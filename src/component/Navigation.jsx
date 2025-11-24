import React, { useState } from "react";
import Style from './Style/navigation.module.css';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { Button } from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Login from '@mui/icons-material/Login';
import { Link } from "react-router-dom";
import Payment from "./sub_component/Payment";
import Payroll from "./sub_component/Payroll";
import Helpdesk from "./sub_component/Helpdesk";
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
import { Box, Typography } from "@mui/material";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

function Navigation() {

  const [country, setCountry] = useState("India");
  const [dropdown, setDropdown] = useState("none");
  const [isDropdown, setIsDropdown] = useState("visible");
  const [isMobileMenu, setIsMobileMenu] = useState(false);

  // -----------  Variables for Online Payments ----------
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
      title: 'Razorpay POS',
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
      title: "Razorpay Capital",
      subtitle: 'Get money for your business needs'
    },
    {
      id: 13,
      icon: CorporateFareIcon,
      title: "Company Registration",
      subtitle: 'Simplify your business incorporation journey'
    }
  ]




  const handleMouseOut = () => {
    setDropdown("none");
  }

  return (
    <React.Fragment>
      <div className={Style.navContainer} >
        <Link to='/' className={Style.logoLink} >
          <div className={Style.logo} onMouseEnter={() => { setDropdown("wingsAI") }} >
            WingsPay
          </div>
        </Link>
        <div className={Style.navButtonContainers}>
          <button className={Style.navButton} onMouseEnter={() => { setDropdown("payment") }}>Payments</button>
          <button className={Style.navButton} onMouseEnter={() => { setDropdown("banking") }}>Banking+</button>
          <button className={Style.navButton} onMouseEnter={() => { setDropdown("payroll") }}>Payroll</button>
          <button className={Style.navButton} onMouseEnter={() => { setDropdown("engage") }}>Engage</button>
          <button className={Style.navButton} onMouseEnter={() => { setDropdown("partners") }}>Partners</button>
          <button className={Style.navButton} onMouseEnter={() => { setDropdown("resources") }}>Resources</button>
          <button className={Style.navButton} onMouseEnter={() => { setDropdown("pricing") }}>Pricing</button>
        </div>
        <div className={Style.sideOptionsButton}>
          <Button startIcon={<SupportAgentIcon></SupportAgentIcon>} sx={{
            textTransform: "none",
            color: "blue",
          }} onMouseEnter={() => { setDropdown("helpdesk") }}  >Helpdesk</Button>
          <Button startIcon={<LanguageIcon></LanguageIcon>} sx={{
            textTransform: "none",
            color: "blue",
          }} onMouseEnter={() => { setDropdown("country") }}>{country}</Button>
          <Button startIcon={<AccountCircle></AccountCircle>} sx={{
            textTransform: "none",
            color: "blue",
            border: 'solid blue 1px'
          }} onMouseEnter={() => { setDropdown("login") }} >Login</Button>
          <Button endIcon={<Login></Login>} sx={{
            textTransform: "none",
            color: "white",
            backgroundColor: "blue",
          }} onMouseEnter={() => { setDropdown("signup") }}>Signup</Button>
        </div>
      </div>
      {
        dropdown == "payment" && <Payment onMouseOut={handleMouseOut} page_name={"payment"} ></Payment>
      }
      {
        dropdown == "banking" && <Payment onMouseOut={handleMouseOut} page_name={"banking"} ></Payment>
      }
      {
        dropdown == "payroll" && <Payroll onMouseOut={handleMouseOut} page_name={"payroll"} ></Payroll>
      }
      {
        dropdown == "partners" && <Payroll onMouseOut={handleMouseOut} page_name={"partners"} ></Payroll>
      }
      {
        dropdown == "resources" && <Payment onMouseOut={handleMouseOut} page_name={"resources"} ></Payment>
      }
      {
        dropdown == "helpdesk" && <Helpdesk onMouseOut={handleMouseOut} page_name={"helpdesk"} ></Helpdesk>
      }
      <div className={Style.mobileNavbarContainer}>
        <Link to='/' className={Style.logoLink} >
          <div className={Style.logo} onMouseEnter={() => { setDropdown("wingsAI") }} >
            WingsPay
          </div>
        </Link>
        <div className={Style.sideMobileContainer}>
          <Button startIcon={<AccountCircle></AccountCircle>} sx={{
            textTransform: "none",
            color: "blue",
            border: 'solid blue 1px'
          }} onMouseEnter={() => { setDropdown("login") }} >Login</Button>
          <Button sx={{
            color: 'blue',
          }} onClick={() => { setIsMobileMenu(!isMobileMenu) }} > {isMobileMenu ? "X" : "☰"} </Button>
        </div>
      </div>

      {
        isMobileMenu && <div className={Style.mobileMenuContainer}>

          <div className={Style.mobileContainerBody}>

            <div className={Style.optionHeading}>ACCEPT PAYMENTS ONLINE</div>
            {
              online_payment.map((payment) => (
                <div item key={payment.id} >
                  <Box sx={{
                    display: 'flex',
                    gap: 3,
                    padding: '0.6rem',
                    alignItems: 'center',
                    marginTop: '8px',
                    marginRight: '8px',
                    justifyContent: 'space-between',
                    '&:hover': {
                      cursor: 'pointer',
                      border: 'solid #77BBF7 1px',
                      borderRadius: '10px',
                      backgroundColor: "#E6F0FC",
                    }
                  }} >
                    <Box sx={{
                      display: 'flex',
                      gap: 3,
                      padding: '0.6rem',
                      alignItems: 'center',
                      marginTop: '8px',
                      marginRight: '8px',
                    }} >
                      <Box component={payment.icon} sx={{
                        color: 'blue',
                      }} />
                      <Box>
                        <Typography sx={{
                          fontSize: '1rem',
                          fontWeight: '400',
                        }}>
                          {payment.title}
                        </Typography>
                        <Typography sx={{
                          fontSize: '0.6rem'
                        }} >
                          {payment.subtitle}
                        </Typography>
                      </Box>
                    </Box>
                    <Box component={KeyboardArrowRightIcon}>
                    </Box>
                  </Box>
                </div>
              ))
            }
            <div className={Style.line}></div>
            <div className={Style.optionHeading}>ACCEPT PAYMENTS OFFLINE</div>
            {
              payment_offline.map((payment) => (
                <div item key={payment.id} >
                  <Box sx={{
                    display: 'flex',
                    gap: 3,
                    padding: '0.6rem',
                    alignItems: 'center',
                    marginTop: '8px',
                    marginRight: '8px',
                    justifyContent: 'space-between',
                    '&:hover': {
                      cursor: 'pointer',
                      border: 'solid #77BBF7 1px',
                      borderRadius: '10px',
                      backgroundColor: "#E6F0FC",
                    }
                  }} >
                    <Box sx={{
                      display: 'flex',
                      gap: 3,
                      padding: '0.6rem',
                      alignItems: 'center',
                      marginTop: '8px',
                      marginRight: '8px',
                    }} >
                      <Box component={payment.icon} sx={{
                        color: 'blue',
                      }} />
                      <Box>
                        <Typography sx={{
                          fontSize: '1rem',
                          fontWeight: '400',
                        }}>
                          {payment.title}
                        </Typography>
                        <Typography sx={{
                          fontSize: '0.6rem'
                        }} >
                          {payment.subtitle}
                        </Typography>
                      </Box>
                    </Box>
                    <Box component={KeyboardArrowRightIcon}>
                    </Box>
                  </Box>
                </div>
              ))
            }
            <div className={Style.line}></div>
            <div className={Style.optionHeading}>INTERNATIONAL PAYMENT</div>
            {
              international_payment.map((payment) => (
                <div item key={payment.id} >
                  <Box sx={{
                    display: 'flex',
                    gap: 3,
                    padding: '0.6rem',
                    alignItems: 'center',
                    marginTop: '8px',
                    marginRight: '8px',
                    justifyContent: 'space-between',
                    '&:hover': {
                      cursor: 'pointer',
                      border: 'solid #77BBF7 1px',
                      borderRadius: '10px',
                      backgroundColor: "#E6F0FC",
                    }
                  }} >
                    <Box sx={{
                      display: 'flex',
                      gap: 3,
                      padding: '0.6rem',
                      alignItems: 'center',
                      marginTop: '8px',
                      marginRight: '8px',
                    }} >
                      <Box component={payment.icon} sx={{
                        color: 'blue',
                      }} />
                      <Box>
                        <Typography sx={{
                          fontSize: '1rem',
                          fontWeight: '400',
                        }}>
                          {payment.title}
                        </Typography>
                        <Typography sx={{
                          fontSize: '0.6rem'
                        }} >
                          {payment.subtitle}
                        </Typography>
                      </Box>
                    </Box>
                    <Box component={KeyboardArrowRightIcon}>
                    </Box>
                  </Box>
                </div>
              ))
            }
            <div className={Style.line}></div>
            <div className={Style.optionHeading}>ALL IN ONE SERVICE</div>
            {
              global_business.map((payment) => (
                <div item key={payment.id} >
                  <Box sx={{
                    display: 'flex',
                    gap: 3,
                    padding: '0.6rem',
                    alignItems: 'center',
                    marginTop: '8px',
                    marginRight: '8px',
                    justifyContent: 'space-between',
                    '&:hover': {
                      cursor: 'pointer',
                      border: 'solid #77BBF7 1px',
                      borderRadius: '10px',
                      backgroundColor: "#E6F0FC",
                    }
                  }} >
                    <Box sx={{
                      display: 'flex',
                      gap: 3,
                      padding: '0.6rem',
                      alignItems: 'center',
                      marginTop: '8px',
                      marginRight: '8px',
                    }} >
                      <Box component={payment.icon} sx={{
                        color: 'blue',
                      }} />
                      <Box>
                        <Typography sx={{
                          fontSize: '1rem',
                          fontWeight: '400',
                        }}>
                          {payment.title}
                        </Typography>
                        <Typography sx={{
                          fontSize: '0.6rem'
                        }} >
                          {payment.subtitle}
                        </Typography>
                      </Box>
                    </Box>
                    <Box component={KeyboardArrowRightIcon}>
                    </Box>
                  </Box>
                </div>
              ))
            }
            <div className={Style.line}></div>
            <div className={Style.optionHeading}>GLOBAL BUSINESS</div>
            {
              global_business.map((payment) => (
                <div item key={payment.id} >
                  <Box sx={{
                    display: 'flex',
                    gap: 3,
                    padding: '0.6rem',
                    alignItems: 'center',
                    marginTop: '8px',
                    marginRight: '8px',
                    justifyContent: 'space-between',
                    '&:hover': {
                      cursor: 'pointer',
                      border: 'solid #77BBF7 1px',
                      borderRadius: '10px',
                      backgroundColor: "#E6F0FC",
                    }
                  }} >
                    <Box sx={{
                      display: 'flex',
                      gap: 3,
                      padding: '0.6rem',
                      alignItems: 'center',
                      marginTop: '8px',
                      marginRight: '8px',
                    }} >
                      <Box component={payment.icon} sx={{
                        color: 'blue',
                      }} />
                      <Box>
                        <Typography sx={{
                          fontSize: '1rem',
                          fontWeight: '400',
                        }}>
                          {payment.title}
                        </Typography>
                        <Typography sx={{
                          fontSize: '0.6rem'
                        }} >
                          {payment.subtitle}
                        </Typography>
                      </Box>
                    </Box>
                    <Box component={KeyboardArrowRightIcon}>
                    </Box>
                  </Box>
                </div>
              ))
            }
          </div>
          <div className={Style.menuFooter}> <Button endIcon={<Login></Login>} sx={{
            textTransform: "none",
            color: "white",
            backgroundColor: "blue",
            marginRight: '1rem',
            marginLeft: '1rem',
            width: '90%',
          }} onMouseEnter={() => { setDropdown("signup") }}>Signup Now</Button></div>
        </div>
      }
      {
        !isMobileMenu && null
      }
    </React.Fragment>
  );
}

export default Navigation;