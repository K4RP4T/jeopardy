export default function once(fn: ((...args: unknown[]) => unknown) | null) {
    return function (this: unknown, e: Event) {
        if (fn) fn.call(this, e);
        fn = null;
    };
}