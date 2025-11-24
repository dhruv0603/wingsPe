import React from "react";
import Style from './style/payroll.module.css';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

function Payroll({ onMouseOut, page_name }) {

    const payroll = [
        {
            id: 1,
            title: 'For startups & SMEs',
            group_name: 'payroll'
        },
        {
            id: 2,
            title: 'For Enterprises',
            group_name: 'payroll'
        }
    ]

    const partners = [
        {
            id: 1,
            title: 'Partner Program',
            group_name: 'partner'
        },
        {
            id: 2,
            title: 'WingsAI Partners',
            group_name: 'partner'
        }
    ]

    return (
        <React.Fragment>
            <div className={Style.patmentContainer} onMouseLeave={onMouseOut}>
                {
                    page_name == "payroll" && <div className={Style.bodyContainer}>
                        <label className={Style.resourceLabel}>PAYROLL</label>
                        {
                            payroll.map((awaness) => (
                                <div item key={awaness.id} className={Style.resourceButton} >
                                    {awaness.title}
                                    <KeyboardArrowRightIcon />
                                </div>
                            ))
                        }
                    </div>
                }
                {
                    page_name == "partners" && <div className={Style.bodyContainer}>
                        <label className={Style.resourceLabel}>PARTNER</label>
                        {
                            partners.map((awaness) => (
                                <div item key={awaness.id} className={Style.resourceButton} >
                                    {awaness.title}
                                    <KeyboardArrowRightIcon />
                                </div>
                            ))
                        }
                    </div>
                }
            </div>
        </React.Fragment>
    );
}

export default Payroll;