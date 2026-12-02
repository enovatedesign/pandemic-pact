import InfoModal from './InfoModal'
import LoadingSpinner from './LoadingSpinner'

/** The highlighted box at the top of a filter sidebar that holds the dataset totals. */
export const sidebarSummaryClasses =
    'text-white w-full p-4 rounded-xl bg-gradient-to-l from-primary/20 shadow-[inset_0_0_10px_rgba(98,213,209,0.25)] flex justify-between items-start gap-2'

/** Stands in for the sidebar totals while a dataset downloads. */
export function SidebarLoadingDataset() {
    return (
        <span role="status" className="flex flex-col gap-1">
            <span className="text-xs font-bold text-gray-300 uppercase">
                Loading Dataset
            </span>
            <LoadingSpinner className="size-9 animate-spin shrink-0 text-primary" aria-hidden="true" />
        </span>
    )
}

/** The red info icon an outbreak page shows beside its totals, holding the CMS's `totalsInfoIconText`. */
export function OutbreakTotalsInfoModal({ text }: { text: string }) {
    return (
        <InfoModal customButtonClasses="shrink-0" iconColour="text-brand-red-500">
            <div dangerouslySetInnerHTML={{ __html: text }} />
        </InfoModal>
    )
}
