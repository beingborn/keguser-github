import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';

export default function FormDatePicker({ selected, onChange, placeholder = 'YYYY-MM-DD' }) {
    return (
        <DatePicker
            selectsRange
            selected={selected}
            onChange={onChange}
            dateFormat="yyyy-MM-dd"
            placeholderText={placeholder}
            className="CustomDatePicker"
        />
    );
}

export function DateRange({ startDate, setStartDate, endDate, setEndDate }) {
    return (
        <FlexBox align="center" gap={1.2} wrap>
            <DatePicker
                selected={startDate}
                onChange={date => setStartDate(date)}
                enableTabLoop={false}
                selectsStart
                dateFormat="yyyy-MM-dd"
                placeholderText="YYYY-MM-DD"
                className="CustomDatePicker"
            />
            <span>~</span>
            <DatePicker
                selected={endDate}
                enableTabLoop={false}
                selectsEnd
                onChange={date => setEndDate(date)}
                dateFormat="yyyy-MM-dd"
                placeholderText="YYYY-MM-DD"
                className="CustomDatePicker"
            />
        </FlexBox>
    );
}
