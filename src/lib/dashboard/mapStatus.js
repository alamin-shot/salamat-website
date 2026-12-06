import { isList, rec } from "@/lib/json";
import { str } from "@/lib/render";

/** API `color` → badge tone. `dark`, `secondary` and anything unknown use the neutral slate badge. */
export function toTone(color) {
    switch (color) {
        case "info":
            return "info";
        case "success":
            return "success";
        case "warning":
            return "warning";
        case "danger":
            return "danger";
        default:
            return "neutral";
    }
}

export function mapStatus(raw) {
    const s = rec(raw);
    const step = typeof s?.step === "number" && Number.isInteger(s.step) && s.step >= 1 ? s.step - 1 : null;
    return {
        key: str(s?.key) ?? "unknown",
        label: str(s?.label) ?? "Unknown",
        tone: toTone(s?.color),
        group: str(s?.group) ?? "",
        isFinal: s?.is_final === true,
        step,
    };
}

/** Delivery-flow labels in step order, e.g. ["Order placed", …, "Delivered"]. */
export function flowSteps(statuses) {
    const steps = [];
    for (const raw of statuses) {
        const s = rec(raw);
        const label = str(s?.label);
        if (typeof s?.step === "number" && label)
            steps.push({ step: s.step, label });
    }
    return steps.sort((a, b) => a.step - b.step).map((s) => s.label);
}

/**
 * recent_orders still send the legacy `{ name, color }` status (doc §5).
 * Look the label up by key in GET /order-statuses; fall back to the name.
 */
export function legacyStatus(raw, statuses) {
    const s = rec(raw);
    const name = str(s?.name) ?? "Unknown";
    const match = isList(statuses) ? rec(statuses.find((x) => rec(x)?.key === name)) : undefined;
    return {
        label: str(match?.label) ?? name,
        tone: toTone(match?.color ?? s?.color),
    };
}
