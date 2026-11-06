/**
 * Delays `fn` until `wait` ms have passed since the last call.
 * `.cancel()` drops a pending call, `.flush()` runs it immediately.
 */
export function debounce<T extends (...args: any[]) => void>(fn: T, wait = 150) {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let lastArgs: Parameters<T> | null = null;

    const debounced = (...args: Parameters<T>) => {
        lastArgs = args;
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            timer = null;
            const a = lastArgs!;
            lastArgs = null;
            fn(...a);
        }, wait);
    };

    debounced.cancel = () => {
        if (timer) clearTimeout(timer);
        timer = null;
        lastArgs = null;
    };

    debounced.flush = () => {
        if (!timer || !lastArgs) return;
        clearTimeout(timer);
        timer = null;
        const a = lastArgs;
        lastArgs = null;
        fn(...a);
    };

    return debounced;
}
