import {millify} from 'millify'

export const dollarValueFormatter = (value: number) => {
    // Updated code to ensure values are always displayed to 2 decimal places as the millify library doesn't have a way to set this directly.
    const formattedValue = millify(value, { precision: 2 });
    const suffix = formattedValue.replace(/[\d.]+/, '');
    const numberWithTwoDecimals = parseFloat(formattedValue).toFixed(2);

    return '$' + numberWithTwoDecimals + suffix;
}

/**
 * Whole numbers with thousands separators, always in en-GB style. A bare
 * toLocaleString() follows the visitor's browser, which shows the same figure as
 * "30.484" or "30 484" depending on who's looking.
 */
export const formatCount = (value: number) => value.toLocaleString('en-GB')

export const axisDollarFormatter = (value: number) => {
    return '$' + millify(value, {precision: 0})
}

export const formatId = (id:string) => {
    let lowerCaseId = null
    let formattedId = null
    
    if (id && typeof id === 'string') {
        lowerCaseId = id.toLowerCase()
        formattedId = lowerCaseId.replace(/\s+/g, '-')
    }

    return formattedId ? formattedId : undefined
}