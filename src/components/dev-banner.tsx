import { DEV_BANNER_TEXT } from "../config/site";

export default function DevBanner() {
    return (
        <div
            role="status"
            className="bg-amber-400 px-4 py-2 text-center text-sm font-medium text-black"
        >
            {DEV_BANNER_TEXT}
        </div>
    );
}
