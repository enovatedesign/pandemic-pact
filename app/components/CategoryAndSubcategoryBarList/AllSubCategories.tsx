import { Fragment, ReactNode, useContext, useMemo } from 'react'
import { GlobalFilterContext } from '../../helpers/filters'
import {
    getColoursByField,
    prepareBarListDataForCategory,
    BarListData,
    BarListDatum,
    isChartDataUnavailable,
} from '../../helpers/bar-list'
import BarList from '../BarList/BarList'
import BarListRow from '../BarList/BarListRow'
import BarListRowHeading from '../BarList/BarListRowHeading'
import BackToParentButton from '../BackToParentButton'
import selectOptions from '../../../data/dist/select-options.json'
import NoDataText from '../NoData/NoDataText'
import { grantsByResearchCategoriesFallbackData } from '../NoData/visualisationFallbackData'
import CategoryLabelTitle from './CategoryLabelTitle'
import InfoModal from '../InfoModal'

interface Props {
    categoryField: string
    subcategoryField: string
    setSelectedCategory?: (category: string | null) => void
    removeCategoryLabels?: boolean
    numberCategoryLabels?: boolean
    renderLabelPrefix?: (datum: BarListDatum) => ReactNode
}

export default function AllSubCategories({
    categoryField,
    subcategoryField,
    setSelectedCategory,
    removeCategoryLabels = false,
    numberCategoryLabels = false,
    renderLabelPrefix,
}: Props) {
    const { grants, datasetStatus = 'ready' } = useContext(GlobalFilterContext)
    
    const [subCategoriesGroupedByParent, subCategories] = useMemo(() => {
        let categories =
            selectOptions[categoryField as keyof typeof selectOptions]

            const subCategoriesGroupedByParent: {
            categoryLabel: string
            categoryDescription?: string
            subCategoryData: BarListData
        }[] = categories.map(
            ({ label, value: categoryValue, description: categoryDescription }: { label: string, value: string, description?: string }) => {
                const categoryLabel = numberCategoryLabels ? `${categoryValue}. ${label}` : label

                const subCategories: any =
                selectOptions[
                    subcategoryField as keyof typeof selectOptions
                ]   
                
                
                const subCategoryData = subCategories
                    .filter(
                        ({ parent }: { parent: string }) =>
                            parent === categoryValue,
                    )
                    .map((category: any) =>
                        prepareBarListDataForCategory(
                            grants,
                            category,
                            subcategoryField,
                        ),
                    )

                return {
                    categoryLabel,
                    categoryDescription,
                    subCategoryData,
                }
            },
        )

        const subCategories = subCategoriesGroupedByParent.flatMap(
            ({ subCategoryData }) => subCategoryData,
        )

        return [subCategoriesGroupedByParent, subCategories]
    }, [categoryField, subcategoryField, grants, numberCategoryLabels])

    const { brightColours, dimColours } = getColoursByField(subcategoryField)
    
    // Categories without data are hidden, but not until the data is ready, when
    // every one shows at zero so the list is already its full length.
    const isHidden = (subCategoryData: BarListData) =>
        datasetStatus === 'ready' && isChartDataUnavailable(subCategoryData)

    let excludedParents: string[] = []

    subCategoriesGroupedByParent.forEach((subCategory) => {
        if (isHidden(subCategory.subCategoryData)) {
            excludedParents.push(subCategory.categoryLabel)
        }
    })

    const filteredSubCategoriesGroupedByParent = subCategoriesGroupedByParent
        .filter(subCategory => !isHidden(subCategory.subCategoryData))
    
    const backToParentButtonLabel = excludedParents.length === 0 
        ? 'Viewing All Sub-Categories'
        : 'Viewing All Available Sub-Categories'
    
    return (
        <>
            {setSelectedCategory && (
                <BackToParentButton
                    label={backToParentButtonLabel}
                    onClick={() => setSelectedCategory(null)}
                />
            )}

            {excludedParents.length > 0 && filteredSubCategoriesGroupedByParent.length !== 0 && (
                <p className='text-brand-grey-600'>
                    <span className="font-bold">Please note: The following sub-categories are hidden due to the filters applied resulting in zero data. </span>{excludedParents.map((parent: string, index: number) => {
                        const parentLabel = index !== excludedParents.length - 1 ? `"${parent}", ` : `"${parent}".`
                        return parentLabel
                    })}
                </p>
            )}
            <BarList
                data={subCategories}
                brightColours={brightColours}
                dimColours={dimColours}
            >

                {filteredSubCategoriesGroupedByParent.length > 0 ? filteredSubCategoriesGroupedByParent.map(({ categoryLabel, categoryDescription, subCategoryData }) => (
                    <Fragment key={categoryLabel}>
                        {!removeCategoryLabels && (
                            <h3 className="text-lg mb-2 mt-6 col-span-4">
                                {categoryLabel}
                                {categoryDescription && (
                                    <InfoModal customButtonClasses="ml-1" iconSize="size-5">
                                        {categoryDescription.split('\n\n').map(paragraph => (
                                            <p key={paragraph}>{paragraph}</p>
                                        ))}
                                    </InfoModal>
                                )}
                            </h3>
                        )}

                        {subCategoryData.map((datum: any) => (
                            // Subgrid keeps the row on BarList's columns; `display: contents` would drop the group role in some browsers
                            <div
                                key={datum['Category Value']}
                                role="group"
                                aria-label={datum['Category Label']}
                                className="col-span-4 grid grid-cols-subgrid gap-y-1 mb-3 last:mb-0"
                            >
                                <BarListRowHeading>
                                    <CategoryLabelTitle 
                                        title={datum['Category Label']} 
                                        categoryDescription={datum['Category Description']} 
                                        prefix={renderLabelPrefix?.(datum)}
                                    />
                                </BarListRowHeading>

                                <BarListRow
                                    dataIndex={subCategories.findIndex(
                                        subCategory =>
                                            subCategory[
                                                'Category Value'
                                            ] === datum['Category Value'],
                                    )}
                                />
                            </div>
                        ))}
                    </Fragment>
                )) : (
                    <div className="col-span-4">
                        <FallbackData/>
                    </div>
                )}
            </BarList>
        </>
    )
}

export const FallbackData = () => {
    const { categoriesAndSubCategoriesFallback } = grantsByResearchCategoriesFallbackData
    
    const { brightColours, dimColours } = getColoursByField('ResearchCat')
    return (
        <div className="w-full relative">
            <div className="w-full blur-md">
                <BarList
                    data={categoriesAndSubCategoriesFallback}
                    brightColours={brightColours}
                    dimColours={dimColours}
                >
                    {categoriesAndSubCategoriesFallback.map((datum: any, index: number) => (
                        <Fragment key={datum['Category Value']}>
                            <BarListRowHeading>
                                <p className="bar-chart-category-label text-gray-600 text-sm">
                                    {datum['Category Label']}
                                </p>

                            </BarListRowHeading>

                            <BarListRow dataIndex={index} />
                        </Fragment>
                    ))}
                </BarList>
            </div>

            <NoDataText/>
        </div>
    )
}
