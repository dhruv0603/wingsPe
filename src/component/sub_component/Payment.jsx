import React, { useState } from "react";
import Style from './style/Payment.module.css';

import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';
import PaymentsIcon from '@mui/icons-material/Payments';
import LinkIcon from '@mui/icons-material/Link';
import PagesIcon from '@mui/icons-material/Pages';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import AccountBalance from '@mui/icons-material/AccountBalance';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import BoltIcon from '@mui/icons-material/Bolt';
import FastForwardIcon from '@mui/icons-material/FastForward';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import LanguageIcon from '@mui/icons-material/Language';
import SendIcon from '@mui/icons-material/Send';
import DoneOutlineIcon from '@mui/icons-material/DoneOutline';
import SpokeIcon from '@mui/icons-material/Spoke';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import PortraitIcon from '@mui/icons-material/Portrait';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import VerifiedIcon from '@mui/icons-material/Verified';
import PercentIcon from '@mui/icons-material/Percent';
import MoveToInboxIcon from '@mui/icons-material/MoveToInbox';
import CorporateFareIcon from '@mui/icons-material/CorporateFare';
import MoneyIcon from '@mui/icons-material/Money';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { Grid } from "@mui/material";
import ServiceButton from "./ServiceButton";


function Payment({ onMouseOut, page_name }) {
    const online_payment = [
        {
            id: 1,
            icon: PaymentsRoundedIcon,
            title: 'Payment Aggregator',
            subtitle: 'Accepting payments made easy for businesses'
        },
        {
            id: 2,
            icon: PaymentsRoundedIcon,
            title: 'Payment Gateway',
            subtitle: 'Payments on your Website & App'
        },
        {
            id: 3,
            icon: LinkIcon,
            title: 'Payment Links',
            subtitle: 'Create & send links to collect money'
        },
        {
            id: 4,
            icon: PagesIcon,
            title: 'Payment Pages',
            subtitle: 'Get paid with personalized page'
        },
        {
            id: 5,
            icon: QrCode2Icon,
            title: 'QR Codes',
            subtitle: 'Multi-feature QR for your business'
        },
        {
            id: 6,
            icon: CurrencyRupeeIcon,
            title: 'UPI Payments',
            subtitle: 'Discover the complete UPI stack'
        },
        {
            id: 7,
            icon: ShoppingCartCheckoutIcon,
            title: 'Magic Checkout',
            subtitle: 'Improve Order Conversions & Reduce RTOs'
        },
        {
            id: 8,
            icon: CompareArrowsIcon,
            title: 'Subscriptions',
            subtitle: 'Collect recurring subscription payments'
        },
        {
            id: 9,
            icon: BoltIcon,
            title: 'Instant Settlement',
            subtitle: 'Customer payments settled faster'
        },
        {
            id: 10,
            icon: FastForwardIcon,
            title: 'Optimizer',
            subtitle: 'Manage multiple payment gateways'
        }
    ]
    const payment_offline = [
        {
            id: 1,
            icon: PointOfSaleIcon,
            title: 'WingsPay POS',
            subtitle: 'Accept Payments In-Store'
        }
    ]

    const international_payment = [
        {
            id: 1,
            icon: LanguageIcon,
            title: 'International Payments',
            subtitle: 'Accept payments from across the globe'
        },
        {
            id: 2,
            icon: SendIcon,
            title: 'International Bank Transfers',
            subtitle: 'Accept USD, GBP, EUR payments in your account'
        }
    ]

    const global_business = [
        {
            id: 1,
            icon: LanguageIcon,
            title: 'Accept Payments from India',
            subtitle: 'Seamless INR collections via UPI & cards'
        }
    ]

    const all_in_one = [
        {
            id: 1,
            icon: DoneOutlineIcon,
            title: 'Omnichannel Payments',
            subtitle: 'One Payment Platform for All Channels'
        }
    ]

    const banking = [
        {
            id: 1,
            icon: SpokeIcon,
            title: "Source to Pay",
            subtitle: 'Integrated Accounts Payable Automation'
        },
        {
            id: 2,
            icon: PaymentsIcon,
            title: "Payouts",
            subtitle: '24 x 7, Instant & Automated Payouts'
        },
        {
            id: 3,
            icon: LinkIcon,
            title: "Payout Links",
            subtitle: 'Send money without recipient account details'
        },
        {
            id: 4,
            icon: OndemandVideoIcon,
            title: "View Live Demo",
            subtitle: 'See RazorpayX in action, no signup required!'
        },
        {
            id: 5,
            icon: AccountBalance,
            title: "Current Account",
            subtitle: 'Supercharged for businesses'
        },
        {
            id: 6,
            icon: PortraitIcon,
            title: "Escrow+ Account",
            subtitle: 'Escrow account for digital-first businesses'
        },
        {
            id: 7,
            icon: CurrencyExchangeIcon,
            title: "Forex/FDI Transfers",
            subtitle: 'Expert-led service to bring foreign currency'
        },
        {
            id: 8,
            icon: VerifiedIcon,
            title: "Bank Account Verification",
            subtitle: 'Instantly verify Bank Account, UPI ID or IFSC'
        },
        {
            id: 9,
            icon: PercentIcon,
            title: "Tax Payments",
            subtitle: 'Pay your business taxes in under 30 seconds'
        },
        {
            id: 10,
            icon: MoveToInboxIcon,
            title: "Lending Tech Stack",
            subtitle: 'Fully compliant, 10-second disbursals'
        },
        {
            id: 11,
            icon: CorporateFareIcon,
            title: "Corporate Cards",
            subtitle: 'Streamline your business expenses'
        },
        {
            id: 12,
            icon: MoneyIcon,
            title: "WingsPay Capital",
            subtitle: 'Get money for your business needs'
        },
        {
            id: 13,
            icon: CorporateFareIcon,
            title: "Company Registration",
            subtitle: 'Simplify your business incorporation journey'
        }
    ]

    const resources_awareness = [
        {
            id: 1,
            title: 'Blog',
            group_name: 'awareness'
        },
        {
            id: 2,
            title: 'Learn',
            group_name: 'awareness'
        },
        {
            id: 3,
            title: 'Events',
            group_name: 'awareness'
        },
        {
            id: 4,
            title: 'White Papers',
            group_name: 'awareness'
        },
        {
            id: 5,
            title: 'Customer Stories',
            group_name: 'awareness'
        }
    ]

    const resources_developer = [
        {
            id: 1,
            title: 'Developer Docs',
            group_name: 'developer'
        },
        {
            id: 2,
            title: 'Integrations',
            group_name: 'developer'
        },
        {
            id: 3,
            title: 'API Reference',
            group_name: 'developer'
        },
        {
            id: 4,
            title: 'API Playground',
            group_name: 'developer'
        },
        {
            id: 5,
            title: 'Onboarding APIs',
            group_name: 'developer'
        }
    ]

    const resources_solution = [
        {
            id: 1,
            title: 'SaaS',
            group_name: 'solution'
        },
        {
            id: 2,
            title: 'E-Commerce',
            group_name: 'solution'
        },
        {
            id: 3,
            title: 'Education',
            group_name: 'solution'
        },
        {
            id: 4,
            title: 'BFSI',
            group_name: 'solution'
        },
        {
            id: 5,
            title: 'Freelance',
            group_name: 'solution'
        }
    ]

    const resources_free_tool = [
        {
            id: 1,
            title: 'GST Calculator',
            group_name: 'free'
        },
        {
            id: 2,
            title: 'Online TDS Payment',
            group_name: 'free'
        },
        {
            id: 3,
            title: 'GST Number Search',
            group_name: 'free'
        },
        {
            id: 4,
            title: 'GST Search by PAN',
            group_name: 'free'
        },
        {
            id: 5,
            title: 'ROI Calculator',
            group_name: 'free'
        },
        {
            id: 6,
            title: 'CAGR Calculator',
            group_name: 'free'
        },
        {
            id: 7,
            title: 'EBITDA Calculator',
            group_name: 'free'
        }
    ]

    return (
        <React.Fragment>
            <div className={Style.patmentContainer} onMouseLeave={onMouseOut} >
                {
                    page_name == "payment" && <div className={Style.bodyContainer}>
                        {
                            online_payment.map((service) => (
                                <div item key={service.id} >
                                    <ServiceButton
                                        icon={service.icon}
                                        title={service.title}
                                        subtitle={service.subtitle}
                                    />
                                </div>
                            ))
                        }
                        {
                            payment_offline.map((service) => (
                                <div item key={service.id} >
                                    <ServiceButton
                                        icon={service.icon}
                                        title={service.title}
                                        subtitle={service.subtitle}
                                    />
                                </div>
                            ))
                        }
                        {
                            international_payment.map((service) => (
                                <div item key={service.id} >
                                    <ServiceButton
                                        icon={service.icon}
                                        title={service.title}
                                        subtitle={service.subtitle}
                                    />
                                </div>
                            ))
                        }
                        {
                            global_business.map((service) => (
                                <div item key={service.id} >
                                    <ServiceButton
                                        icon={service.icon}
                                        title={service.title}
                                        subtitle={service.subtitle}
                                    />
                                </div>
                            ))
                        }
                        {
                            all_in_one.map((service) => (
                                <div item key={service.id} >
                                    <ServiceButton
                                        icon={service.icon}
                                        title={service.title}
                                        subtitle={service.subtitle}
                                    />
                                </div>
                            ))
                        }
                    </div>
                }
                {
                    page_name == "banking" && <div className={Style.bodyContainer}>
                        {
                            banking.map((service) => (
                                <div item key={service.id} >
                                    <ServiceButton
                                        icon={service.icon}
                                        title={service.title}
                                        subtitle={service.subtitle}
                                    />
                                </div>
                            ))
                        }
                    </div>
                }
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
                {
                    page_name == "resources" && <div className={Style.bodyContainerResources}>
                        <div className={Style.resoucesContainer}>
                            <label className={Style.resourceLabel}>AWARENESS</label>
                            {
                                resources_awareness.map((awaness) => (
                                    <div item key={awaness.id} className={Style.resourceButton} >
                                        {awaness.title}
                                        <KeyboardArrowRightIcon />
                                    </div>
                                ))
                            }
                        </div>
                        <div className={Style.resoucesContainer}>
                            <label className={Style.resourceLabel}>DEVELOPERS</label>
                            {
                                resources_developer.map((awaness) => (
                                    <div item key={awaness.id} className={Style.resourceButton} >
                                        {awaness.title}
                                        <KeyboardArrowRightIcon />
                                    </div>
                                ))
                            }
                        </div>
                        <div className={Style.resoucesContainer}>
                            <label className={Style.resourceLabel}>SOLUTIONS</label>
                            {
                                resources_solution.map((awaness) => (
                                    <div item key={awaness.id} className={Style.resourceButton} >
                                        {awaness.title}
                                        <KeyboardArrowRightIcon />
                                    </div>
                                ))
                            }
                        </div>
                        <div className={Style.resoucesContainer}>
                            <label className={Style.resourceLabel}>FREE TOOLS</label>
                            {
                                resources_free_tool.map((awaness) => (
                                    <div item key={awaness.id} className={Style.resourceButton} >
                                        {awaness.title}
                                        <KeyboardArrowRightIcon />
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                }
                {
                    page_name == "payment" && <div className={Style.line}></div>
                }
                {
                    page_name == "payment" && <div className={Style.footer}>
                        Payment aggregation services provided by WingsPay (A software product of WingsAI Private Limited), an RBI Authorised Online Payment Aggregator
                    </div>
                }
                {
                    page_name == "banking" && <div className={Style.line}></div>
                }
                {
                    page_name == "banking" && <div className={Style.footer}>
                        Business Banking+ is operated under WingsAI Privated Limited where the banking services are provided by scheduled commercial banks. Digital Lending is operated under WingsAI Private Limited, a Lending Service Provider to Regulated Entities authorised by RBI.
                    </div>
                }
            </div>
        </React.Fragment>
    );
}

export default Payment;