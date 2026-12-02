"use client";

import {
    Children,
    useEffect,
    useId,
    useRef,
    useState,
    type ReactNode,
} from "react";

type CarouselProps = {
    children: ReactNode;
    label: string;
    className?: string;
    adaptiveHeight?: boolean;
};

export default function Carousel({
    children,
    label,
    className = "",
    adaptiveHeight = false,
}: CarouselProps) {
    const track = useRef<HTMLDivElement>(null);
    const container = useRef<HTMLDivElement>(null);
    const pauseUntil = useRef(0);
    const id = useId();
    const count = Children.count(children);

    const [canGoBack, setCanGoBack] = useState(false);
    const [canGoForward, setCanGoForward] = useState(false);

    useEffect(() => {
        const element = track.current;
        if (!element) return;

        function updateButtons() {
            if (!element) return;

            setCanGoBack(element.scrollLeft > 2);
            setCanGoForward(
                element.scrollLeft + element.clientWidth <
                element.scrollWidth - 2,
            );
        }

        updateButtons();

        const observer = new ResizeObserver(updateButtons);
        observer.observe(element);

        element.addEventListener("scroll", updateButtons, { passive: true });

        return () => {
            observer.disconnect();
            element.removeEventListener("scroll", updateButtons);
        };
    }, [count]);

    // Match the track height to the currently visible cards, not the tallest card in the collection.
    useEffect(() => {
        if (!adaptiveHeight) return;
        const element = track.current;
        if (!element) return;
        let frame = 0;
        const updateHeight = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const viewport = element.getBoundingClientRect();
                const cards = Array.from(element.children) as HTMLElement[];
                const visible = cards.filter((card) => {
                    const rect = card.getBoundingClientRect();
                    const overlap = Math.max(0, Math.min(rect.right, viewport.right) - Math.max(rect.left, viewport.left));
                    return overlap >= Math.min(rect.width * 0.5, viewport.width * 0.5);
                });
                const heights = (visible.length ? visible : cards.slice(0, 1))
                    .map((card) => card.offsetHeight);
                const styles = getComputedStyle(element);
                const verticalSpace =
                    (parseFloat(styles.paddingTop) || 0) +
                    (parseFloat(styles.paddingBottom) || 0) +
                    (parseFloat(styles.borderTopWidth) || 0) +
                    (parseFloat(styles.borderBottomWidth) || 0);
                if (heights.length) {
                    element.style.height = `${Math.ceil(Math.max(...heights) + verticalSpace + 2)}px`;
                }
            });
        };
        const observer = new ResizeObserver(updateHeight);
        Array.from(element.children).forEach((child) => observer.observe(child));
        element.addEventListener("scroll", updateHeight, { passive: true });
        element.addEventListener("load", updateHeight, true);
        window.addEventListener("resize", updateHeight);
        updateHeight();
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            element.removeEventListener("scroll", updateHeight);
            element.removeEventListener("load", updateHeight, true);
            window.removeEventListener("resize", updateHeight);
            element.style.height = "";
        };
    }, [adaptiveHeight, count]);

    function move(direction: number) {
        pauseUntil.current = Date.now() + 8000;

        const element = track.current;
        const firstItem = element?.firstElementChild;

        if (!element || !firstItem) return;

        const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
        const distance = firstItem.getBoundingClientRect().width + gap;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        element.scrollBy({
            left: direction * distance,
            behavior: reducedMotion ? "auto" : "smooth",
        });
    }
    useEffect(() => {
        const element = track.current;
        const wrapper = container.current;

        if (!element || !wrapper || count <= 1) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );

        let visible = false;

        const observer = new IntersectionObserver(
            ([entry]) => {
                visible = entry.isIntersecting;
            },
            { threshold: 0.25 },
        );

        observer.observe(wrapper);

        function pauseInteraction() {
            pauseUntil.current = Date.now() + 8000;
        }

        element.addEventListener("pointerdown", pauseInteraction, {
            passive: true,
        });

        element.addEventListener("wheel", pauseInteraction, {
            passive: true,
        });

        element.addEventListener("keydown", pauseInteraction);

        const interval = window.setInterval(() => {
            if (
                document.hidden ||
                !visible ||
                reducedMotion.matches ||
                Date.now() < pauseUntil.current ||
                wrapper.matches(":hover") ||
                wrapper.contains(document.activeElement) ||
                document.querySelector("dialog[open]")
            ) {
                return;
            }

            const maxScroll = element.scrollWidth - element.clientWidth;

            // Não movimenta quando todos os cartões já cabem na tela.
            if (maxScroll <= 2) return;

            const firstItem = element.firstElementChild;
            if (!firstItem) return;

            const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
            const distance = firstItem.getBoundingClientRect().width + gap;
            const reachedEnd = element.scrollLeft >= maxScroll - 2;

            element.scrollTo({
                left: reachedEnd
                    ? 0
                    : Math.min(element.scrollLeft + distance, maxScroll),
                behavior: "smooth",
            });
        }, 4000);

        return () => {
            window.clearInterval(interval);
            observer.disconnect();

            element.removeEventListener("pointerdown", pauseInteraction);
            element.removeEventListener("wheel", pauseInteraction);
            element.removeEventListener("keydown", pauseInteraction);
        };
    }, [count]);

    return (
        <div ref={container} className="carousel" role="group" aria-label={label}>
            <div className="carousel-controls">
                <button
                    type="button"
                    aria-label={`Voltar em ${label}`}
                    aria-controls={id}
                    disabled={!canGoBack}
                    onClick={() => move(-1)}
                >
                    <svg className="carousel-arrow carousel-arrow-back" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>

                <button
                    type="button"
                    aria-label={`Avançar em ${label}`}
                    aria-controls={id}
                    disabled={!canGoForward}
                    onClick={() => move(1)}
                >
                    <svg className="carousel-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
            </div>

            <div
                id={id}
                ref={track}
                className={`carousel-track ${className}${adaptiveHeight ? " carousel-track-adaptive" : ""}`}
                tabIndex={0}
                role="region"
                aria-label={label}
            >
                {children}
            </div>

            {count === 0 && (
                <p className="carousel-empty">
                    Nenhum item disponível nesta categoria.
                </p>
            )}
        </div>
    );
}
