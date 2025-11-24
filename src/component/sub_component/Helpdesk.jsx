import React from "react";
import Style from './style/helpdesk.module.css';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';


function Helpdesk({ onMouseOut, page_name }) {

    const raise_a_ticket = [
        {
            id: 1,
            title: 'Payments',
            group_name: 'ticket'
        },
        {
            id: 2,
            title: 'Banking+',
            group_name: 'ticket'
        },
        {
            id: 3,
            title: 'Payroll',
            group_name: 'ticket'
        },
        {
            id: 4,
            title: 'POS',
            group_name: 'ticket'
        },
        {
            id: 5,
            title: 'Digital Lending',
            group_name: 'ticket'
        }
    ]

    const others = [
        {
            id: 1,
            title: 'Knowledgebase',
            group_name: 'ticket'
        },
        {
            id: 2,
            title: 'Chargeback Guides',
            group_name: 'ticket'
        },
        {
            id: 3,
            title: 'Settlement Guides',
            group_name: 'ticket'
        }
    ]

    return (
        <React.Fragment>
            <div className={Style.helpdeskContainer} onMouseLeave={onMouseOut} >
                {
                    page_name == "helpdesk" && <div className={Style.bodyContainerResources}>
                        <div className={Style.resoucesContainer}>
                            <label className={Style.resourceLabel}>RAISE A TICKET</label>
                            {
                                raise_a_ticket.map((awaness) => (
                                    <div item key={awaness.id} className={Style.resourceButton} >
                                        {awaness.title}
                                        <KeyboardArrowRightIcon />
                                    </div>
                                ))
                            }
                        </div>
                        <div className={Style.resoucesContainer}>
                            <label className={Style.resourceLabel}>OTHERS</label>
                            {
                                others.map((awaness) => (
                                    <div item key={awaness.id} className={Style.resourceButton} >
                                        {awaness.title}
                                        <KeyboardArrowRightIcon />
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                }
            </div>
        </React.Fragment>
    );
}

export default Helpdesk;