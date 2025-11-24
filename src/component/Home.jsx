// home.jsx
import React, { useRef, useEffect } from "react";
import Navigation from "./Navigation";
import Style from "./Style/home.module.css";
import PersonIcon from '@mui/icons-material/Person';
import ImageSlider from "./ImageSlider";
import { Box } from "@mui/material";
import Instagram from '@mui/icons-material/Instagram';
import FacebookRounded from '@mui/icons-material/FacebookRounded';
import X from '@mui/icons-material/X';
import GitHub from '@mui/icons-material/GitHub';

const Home = () => {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const nextBtn = document.querySelector(`.${Style.nextBtn}`);
    const prevBtn = document.querySelector(`.${Style.prevBtn}`);

    const goNext = () => {
      track.style.transition = "transform 0.6s ease-in-out";
      track.style.transform = "translateX(-100%)";

      setTimeout(() => {
        track.appendChild(track.firstElementChild); // Move first → last
        track.style.transition = "none";
        track.style.transform = "translateX(0)";
        void track.offsetHeight; // Trigger reflow
        track.style.transition = "transform 0.6s ease-in-out";
      }, 600);
    };

    const goPrev = () => {
      track.style.transition = "none";
      track.insertBefore(track.lastElementChild, track.firstElementChild);
      track.style.transform = "translateX(-100%)";

      void track.offsetHeight; // Trigger reflow

      track.style.transition = "transform 0.6s ease-in-out";
      track.style.transform = "translateX(0)";
    };

    nextBtn?.addEventListener("click", goNext);
    prevBtn?.addEventListener("click", goPrev);

    // Cleanup
    return () => {
      nextBtn?.removeEventListener("click", goNext);
      prevBtn?.removeEventListener("click", goPrev);
    };
  }, []);

  return (
    <>
      <Navigation />
      <div className={Style.bodyContainer}>
        <div className={Style.sliderContainer}>
          <button className={Style.prevBtn}>‹</button>
          <button className={Style.nextBtn}>›</button>
          <div className={Style.sliderWrapper}>
            <div className={Style.sliderTrack} ref={trackRef}>
              <div className={Style.slide}>
                <div className={Style.content}>
                  <div className={Style.contentContainer}>
                    <div className={Style.sliderFirstContainer}>
                      <div className={Style.headingSlider}>Effortless Banking</div>
                      <div className={Style.secondSlider}> for India's boldest disruptors </div>
                      <div className={Style.infoContainer}>Powerfull Automation | Smart Dashboard | Integrated Access </div>
                      <div className={Style.buttonConatinerSlider}> <button className={Style.buttonFirst}>Sign Up Now</button> <button className={Style.secondButton}>Know more</button></div>
                    </div>
                    <div className={Style.SecondFirstContainer}>
                      <PersonIcon sx={{
                        width: '18rem',
                        height: '18rem',
                        color: 'lightblue',
                      }}></PersonIcon>
                    </div>
                  </div>
                </div>
              </div>
              <div className={Style.slide}>
                <div className={Style.content}> <div className={Style.contentContainer}>
                  <div className={Style.sliderFirstContainer}>
                    <div className={Style.headingSlider}>Advanced Payment Solutions</div>
                    <div className={Style.secondSlider}> for India's boldest disruptors </div>
                    <div className={Style.infoContainer}>100+ Payment Methods | Easy Integration | Powerfull Dashboard </div>
                    <div className={Style.buttonConatinerSlider}> <button className={Style.buttonFirst}>Sign Up Now</button> <button className={Style.secondButton}>Know more</button></div>
                  </div>
                  <div className={Style.SecondFirstContainer}>
                    <PersonIcon sx={{
                      width: '18rem',
                      height: '18rem',
                      color: 'lightblue',
                    }}></PersonIcon>
                  </div>
                </div>
                </div>
              </div>
              <div className={Style.slide}>
                <div className={Style.content}> <div className={Style.contentContainer}>
                  <div className={Style.sliderFirstContainer}>
                    <div className={Style.headingSlider}>Automated Payroll</div>
                    <div className={Style.secondSlider}> for India's boldest disruptors </div>
                    <div className={Style.infoContainer}>Automated Payroll & Compliances | Built for Startups & Enterprises </div>
                    <div className={Style.buttonConatinerSlider}> <button className={Style.buttonFirst}>Sign Up Now</button> <button className={Style.secondButton}>Know more</button></div>
                  </div>
                  <div className={Style.SecondFirstContainer}>
                    <PersonIcon sx={{
                      width: '18rem',
                      height: '18rem',
                      color: 'lightblue',
                    }}></PersonIcon>
                  </div>
                </div>
                </div>
              </div>
              <div className={Style.slide}>
                <div className={Style.content}><div className={Style.contentContainer}>
                  <div className={Style.sliderFirstContainer}>
                    <div className={Style.headingSlider}>International Payments</div>
                    <div className={Style.secondSlider}> for India's boldest disruptors </div>
                    <div className={Style.infoContainer}>Accept cards, bank transfers and Apple Pay from 180+ countries </div>
                    <div className={Style.buttonConatinerSlider}> <button className={Style.buttonFirst}>Sign Up Now</button> <button className={Style.secondButton}>Know more</button></div>
                  </div>
                  <div className={Style.SecondFirstContainer}>
                    <PersonIcon sx={{
                      width: '18rem',
                      height: '18rem',
                      color: 'lightblue',
                    }}></PersonIcon>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ImageSlider></ImageSlider>
        <div className={Style.bodyInnerContainer}>
          <div className={Style.information}>
            <div className={Style.informationOne}>The all in one  <label className={Style.green}>finance platform</label> </div>
            <div className={Style.informationTwo}>you’ve been looking for </div>
            <div className={Style.informationThree}>With Razorpay, you can: |
              <button className={Style.innerButton}>Accept Payments</button>
              <button className={Style.innerButton}>Make Payouts</button>
              <button className={Style.innerButton}>Start Business Banking</button>
              <button className={Style.innerButton}>Automate Payroll</button>
              <button className={Style.innerButton}>Get Credit & Loans</button>
            </div>
          </div>

          <div className={Style.makePaymentContainer}>
            <div className={Style.acceptPayment}>Accept Payments</div>
            <div className={Style.itemsContainerF}>
              <div className={Style.productItem}>
                <div className={Style.productImage}><img src="./order.png" height={300} ></img></div>
                <div className={Style.productInformation}>
                  <div className={Style.productTitle}>Payment Button</div>
                  <div className={Style.productSubTitle}> Effortlessly add a Pay Now button without any code required.</div>
                  <div className={Style.buttonProductContainer}> <button className={Style.buttonPayP}>Sign Up Now</button>
                    <button className={Style.buttonK}>Know More</button> </div>
                </div>
              </div>
              <div className={Style.productItem}>
                <div className={Style.productImage}><img src="./link.png" height={280} ></img></div>
                <div className={Style.productInformation}>
                  <div className={Style.productTitle}>Payment Links</div>
                  <div className={Style.productSubTitle}> Create and share links over email, text and social to accept payments instantly</div>
                  <div className={Style.buttonProductContainer}> <button className={Style.buttonPayP}>Sign Up Now</button>
                    <button className={Style.buttonK}>Know More</button> </div>
                </div>
              </div>
              <div className={Style.productItem}>
                <div className={Style.productImage}><img src="./pos.png" height={290} width={260} ></img></div>
                <div className={Style.productInformation}>
                  <div className={Style.productTitle}>WingsPay POS</div>
                  <div className={Style.productSubTitle}> Accept seamless in-store payments with India's best POS solution</div>
                  <div className={Style.buttonProductContainer}> <button className={Style.buttonPayP}>Sign Up Now</button>
                    <button className={Style.buttonK}>Know More</button> </div>
                </div>
              </div>
              <div className={Style.productItem}>
                <div className={Style.productImage}><img src="./page.png" height={280} ></img></div>
                <div className={Style.productInformation}>
                  <div className={Style.productTitle}>Payment Pages</div>
                  <div className={Style.productSubTitle}> Accept payments on a custom-branded online store with zero coding.</div>
                  <div className={Style.buttonProductContainer}> <button className={Style.buttonPayP}>Sign Up Now</button>
                    <button className={Style.buttonK}>Know More</button> </div>
                </div>
              </div>
            </div>
          </div>

          <div className={Style.makePaymentContainer}>
            <div className={Style.acceptPayment}>Make Payouts</div>
            <div className={Style.itemsContainerF}>
              <div className={Style.productItem}>
                <div className={Style.productImage}><img src="./payout.png" height={300} width={260}></img></div>
                <div className={Style.productInformation}>
                  <div className={Style.productTitle}>API & Bulk Payouts</div>
                  <div className={Style.productSubTitle}> Make multiple payouts from a single click from your dashboard.</div>
                  <div className={Style.buttonProductContainer}> <button className={Style.buttonPayP}>Sign Up Now</button>
                    <button className={Style.buttonK}>Know More</button> </div>
                </div>
              </div>
              <div className={Style.productItem}>
                <div className={Style.productImage}><img src="./source.png" height={290} width={260}></img></div>
                <div className={Style.productInformation}>
                  <div className={Style.productTitle}>Source to Pay</div>
                  <div className={Style.productSubTitle}> Control and optimize vendor payments with an integrated payables solution.</div>
                  <div className={Style.buttonProductContainer}> <button className={Style.buttonPayP}>Sign Up Now</button>
                    <button className={Style.buttonK}>Know More</button> </div>
                </div>
              </div>
              <div className={Style.productItem}>
                <div className={Style.productImage}><img src="./payout-link.png" height={290} width={260} ></img></div>
                <div className={Style.productInformation}>
                  <div className={Style.productTitle}>Payout Links</div>
                  <div className={Style.productSubTitle}>Share payout links for instant payments, no bank details need.</div>
                  <div className={Style.buttonProductContainer}> <button className={Style.buttonPayP}>Sign Up Now</button>
                    <button className={Style.buttonK}>Know More</button> </div>
                </div>
              </div>
              <div className={Style.productItem}>
                <div className={Style.productImage}><img src="./tax.png" height={280} ></img></div>
                <div className={Style.productInformation}>
                  <div className={Style.productTitle}>Tax Payments</div>
                  <div className={Style.productSubTitle}> Online tax payments in a single click.</div>
                  <div className={Style.buttonProductContainer}> <button className={Style.buttonPayP}>Sign Up Now</button>
                    <button className={Style.buttonK}>Know More</button> </div>
                </div>
              </div>
            </div>
          </div>

        </div>
        <div className={Style.homeFooterContainer}>
          <div className={Style.aboutCompany}>
            <div className={Style.footerLogo}>WingsPay</div>
            <div className={Style.footerInfo}>WingsPay is the only payments solution in India that allows businesses to accept, process and disburse payments with its product suite. It gives you access to all payment modes including credit card, debit card, netbanking, UPI and popular wallets including JioMoney, Mobikwik, Airtel Money, FreeCharge, Ola Money and PayZapp.</div>
            <div className={Style.footerInfo}>
              WingspayX supercharges your business banking experience, bringing effectiveness, efficiency, and excellence to all financial processes. With WingspayX, businesses can get access to fully-functional current accounts, supercharge their payouts and automate payroll compliance.
            </div>
            <div className={Style.footerInfo}>
              Manage your marketplace, automate bank transfers, collect recurring payments, share invoices with customers and avail working capital loans - all from a single platform. Fast forward your business with Razorpay.
            </div>
            <div className={Style.footerInfo}>Disclaimer: The WingspayX powered Current Account and VISA corporate credit card are provided by RBI licensed banks. Your WingspayX powered current account is provided by our partner banks i.e, ICICI, RBL, Yes bank, in accordance with RBI regulations. WingspayX itself is not a bank and doesn't hold or claim to hold a banking license.</div>
          </div>
          <div className={Style.OptionFirst}>
            <div className={Style.footerBox}>
              <div className={Style.footerLabel}>ACCEPT PAYMENTS</div>
              <div><button className={Style.footerButtonOption}>Payment Aggregator</button></div>
              <div><button className={Style.footerButtonOption}>Payment Gateway</button></div>
              <div><button className={Style.footerButtonOption}>Payment Pages</button></div>
              <div><button className={Style.footerButtonOption}>Payment Links</button></div>
              <div><button className={Style.footerButtonOption}>WingsPay POS</button></div>
              <div><button className={Style.footerButtonOption}>QR Codes</button></div>
              <div><button className={Style.footerButtonOption}>Subscriptions</button></div>
              <div><button className={Style.footerButtonOption}>Smart Collect</button></div>
              <div><button className={Style.footerButtonOption}>Optimizer</button></div>
              <div><button className={Style.footerButtonOption}>Instant Sattelements</button></div>
            </div>
            <div className={Style.footerBox}>
              <div className={Style.footerLabel}>PAYROLL</div>
              <div><button className={Style.footerButtonOption}>WingsPay X Payroll</button></div>
            </div>
            <div className={Style.footerBox}>
              <div className={Style.footerLabel}>BECOME A PARTNER</div>
              <div><button className={Style.footerButtonOption}>Refer and Earn</button></div>
              <div><button className={Style.footerButtonOption}>Onboarding APIs</button></div>
            </div>
            <div className={Style.footerBox}>
              <div className={Style.footerLabel}>MORE</div>
              <div><button className={Style.footerButtonOption}>Route</button></div>
              <div><button className={Style.footerButtonOption}>Invoices</button></div>
              <div><button className={Style.footerButtonOption}>Freelancer Payments</button></div>
              <div><button className={Style.footerButtonOption}>International Payments</button></div>
              <div><button className={Style.footerButtonOption}>Flash Checkouts</button></div>
              <div><button className={Style.footerButtonOption}>UPI</button></div>
              <div><button className={Style.footerButtonOption}>ePOS</button></div>
              <div><button className={Style.footerButtonOption}>Checkout Demo</button></div>
            </div>
          </div>
          <div className={Style.OptionSecond}>
            <div className={Style.footerBox}>
              <div className={Style.footerLabel}>COMPANY</div>
              <div><button className={Style.footerButtonOption}>About Us</button></div>
              <div><button className={Style.footerButtonOption}>Careers</button></div>
              <div><button className={Style.footerButtonOption}>Terms of Use</button></div>
              <div><button className={Style.footerButtonOption}>Privacy Policy</button></div>
              <div><button className={Style.footerButtonOption}>Grievance Redressal</button></div>
              <div><button className={Style.footerButtonOption}>Responsible Disclosure</button></div>
              <div><button className={Style.footerButtonOption}>Partners</button></div>
              <div><button className={Style.footerButtonOption}>White Papers</button></div>
              <div><button className={Style.footerButtonOption}>Corporate Information</button></div>
            </div>
            <div className={Style.footerBox}>
              <div className={Style.footerLabel}>COMPANY</div>
              <div><button className={Style.footerButtonOption}>Support</button></div>
              <div><button className={Style.footerButtonOption}>Knowledge base</button></div>
            </div>
            <div className={Style.footerBox}>
              <div className={Style.footerLabel}>FIND US ONLINE</div>
              <div className={Style.onlineLogos}>
                <Box sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                }}>
                  <Instagram sx={{
                    color: 'blue',
                  }} ></Instagram>
                  <FacebookRounded sx={{
                    color: 'blue',
                  }} ></FacebookRounded>
                  <X sx={{
                    color: 'blue',
                  }} ></X>
                  <GitHub sx={{
                    color: 'blue',
                  }} ></GitHub>
                </Box>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;