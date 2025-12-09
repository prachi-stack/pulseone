import './about.css'
import { Link } from 'react-router-dom'

function App() {
  return (
    <div className="aboutt">
      <div className="about">
        <img src="/about.png" alt="" className="aboutbgimg" />
        <div className="abouthero">
          <h1 className="">
            We Are Transforming Healthcare Access in{" "}
            <span className="br-desktop"><br /></span>
            Small Town India
          </h1>
          <p className="aboutherop">PulseOne is dedicated to bridging critical healthcare gaps by connecting hospitals, patients, and financial partners through a seamless and integrated digital ecosystem. We are here to make quality healthcare accessible, affordable, and transparent.</p>
        </div>
      </div>

      <div className="impact">
        <div className="row g-0">
          <div className="col-md-6 col-12 g-0">
            <h1 className="impactheading">
              Our Growing Impact in<br /> Transforming Healthcare
            </h1>
          </div>
          <div className="col-md-6 col-12 g-0">
            <div className="col-md-12 herop g-0">
              PulseOne is dedicated to bridging critical healthcare gaps by connecting hospitals, patients, and financial partners through a seamless and integrated digital ecosystem. We are driven by the mission to make quality healthcare accessible, affordable, and transparent for underserved communities in rural and small-town India.
            </div>
            <div className="row g-4 impactp">
              <div className="col-md-6 col-6">
                <h1 className="">30</h1>
                <p className="">Hospitals Connected </p>
              </div>
              <div className="col-md-6 col-6 ">
                <h1>1500</h1>
                <p className="">Patients Served</p>
              </div>
              <div className="col-md-6 col-6">
                <h1 className="">500+</h1>
                <p className="">Healthcare Financing Disbursed</p>
              </div>
              <div className="col-md-6 col-6">
                <h1>20+</h1>
                <p className="">Towns Covered</p>
              </div>
            </div>
          </div>
        </div>
        <div className="row m-auto ">
          <img src="/impactimg.png" alt="" className="impactimg custom-rowimg" />
        </div>
      </div>

      <div className="values">
        <div className="">
          <p className="valuep">Our values</p>
          <h1 className="valueh">These are Our <span className="br-mobile"><br /></span> Core values</h1>
        </div>
        <div className="row row-cols-1 row-cols-md-3 g-5">
          <div className="col">
            <svg className='mb-4' xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
              <g clip-path="url(#clip0_9769_62512)">
                <path d="M22 0C27.8348 0 33.4305 2.31785 37.5564 6.44365C41.6822 10.5695 44 16.1652 44 22C44 27.8348 41.6822 33.4305 37.5564 37.5564C33.4305 41.6822 27.8348 44 22 44C16.1652 44 10.5695 41.6822 6.44365 37.5564C2.31785 33.4305 0 27.8348 0 22C0 16.1652 2.31785 10.5695 6.44365 6.44365C10.5695 2.31785 16.1652 0 22 0ZM22 2.75C16.8946 2.75 11.9983 4.77812 8.38819 8.38819C4.77812 11.9983 2.75 16.8946 2.75 22C2.75 27.1054 4.77812 32.0017 8.38819 35.6118C11.9983 39.2219 16.8946 41.25 22 41.25C27.1054 41.25 32.0017 39.2219 35.6118 35.6118C39.2219 32.0017 41.25 27.1054 41.25 22C41.25 16.8946 39.2219 11.9983 35.6118 8.38819C32.0017 4.77812 27.1054 2.75 22 2.75ZM32.9285 14.6905C33.0302 14.9955 33.0217 15.3265 32.9047 15.6259C32.7876 15.9254 32.5693 16.1743 32.2878 16.3295L32.0595 16.4285L24.75 18.865V25.9022L27.4285 33.9405C27.5302 34.2455 27.5217 34.5765 27.4047 34.8759C27.2876 35.1754 27.0693 35.4243 26.7878 35.5795L26.5595 35.6785C26.2545 35.7802 25.9235 35.7717 25.6241 35.6547C25.3246 35.5376 25.0757 35.3193 24.9205 35.0378L24.8215 34.8095L22.0715 26.5595L22 26.125L21.9285 26.5595L19.1785 34.8095C19.0716 35.1371 18.8457 35.4126 18.5453 35.5816C18.245 35.7505 17.8921 35.8005 17.5567 35.7216C17.2212 35.6428 16.9276 35.4408 16.7339 35.1558C16.5403 34.8708 16.4607 34.5234 16.511 34.1825L16.5715 33.9405L19.25 25.894V18.865L11.9405 16.4285C11.6129 16.3216 11.3374 16.0957 11.1684 15.7953C10.9995 15.495 10.9495 15.1421 11.0284 14.8067C11.1072 14.4712 11.3092 14.1776 11.5942 13.9839C11.8792 13.7903 12.2266 13.7107 12.5675 13.761L12.8095 13.8215L20.8533 16.5H23.144L31.1905 13.8215C31.5362 13.7065 31.9134 13.7335 32.2393 13.8964C32.5652 14.0593 32.813 14.3449 32.9285 14.6905ZM22 8.25C22.7293 8.25 23.4288 8.53973 23.9445 9.05546C24.4603 9.57118 24.75 10.2707 24.75 11C24.75 11.7293 24.4603 12.4288 23.9445 12.9445C23.4288 13.4603 22.7293 13.75 22 13.75C21.2707 13.75 20.5712 13.4603 20.0555 12.9445C19.5397 12.4288 19.25 11.7293 19.25 11C19.25 10.2707 19.5397 9.57118 20.0555 9.05546C20.5712 8.53973 21.2707 8.25 22 8.25Z" fill="#61E786" />
              </g>
              <defs>
                <clipPath id="clip0_9769_62512">
                  <rect width="44" height="44" fill="white" />
                </clipPath>
              </defs>
            </svg>
            <h2 className="mb-4">Accessibility</h2>
            <p className="">We believe every individual, regardless of location, deserves equal access to quality healthcare services.</p>
          </div>
          <div className="col">
            <svg className='mb-4' xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 42 42" fill="none">
              <path d="M4.04684e-06 17.073C-0.00265436 13.2122 1.3045 9.46468 3.70788 6.44277C6.11125 3.42086 9.46873 1.30327 13.2317 0.436027C16.9946 -0.431216 20.9405 0.00317204 24.4245 1.66821C27.9086 3.33324 30.7248 6.13047 32.4129 9.6028C34.8565 10.7938 36.9801 12.5512 38.6069 14.7286C40.2338 16.9061 41.3168 19.4407 41.7657 22.1212C42.2146 24.8018 42.0165 27.5508 41.1879 30.1393C40.3592 32.7279 38.924 35.081 37.0018 37.0029C35.0795 38.9247 32.7259 40.3596 30.1368 41.1881C27.5477 42.0165 24.7981 42.2146 22.1169 41.7657C19.4358 41.3169 16.9007 40.2342 14.7227 38.6077C12.5448 36.9812 10.787 34.858 9.59575 32.415C6.71832 31.0146 4.29275 28.8334 2.59599 26.1206C0.899231 23.4077 -0.000335006 20.2726 4.04684e-06 17.073ZM13.5049 33.7615C14.7583 35.3866 16.3437 36.7259 18.1556 37.69C19.9675 38.6542 21.9642 39.221 24.0125 39.3528C26.0608 39.4846 28.1136 39.1783 30.0342 38.4544C31.9547 37.7304 33.6988 36.6054 35.1502 35.1543C36.6016 33.7033 37.7268 31.9595 38.451 30.0394C39.1751 28.1193 39.4815 26.0668 39.3496 24.019C39.2178 21.9711 38.6508 19.9749 37.6865 18.1634C36.7221 16.3519 35.3825 14.7668 33.7571 13.5138C34.3515 16.2972 34.2401 19.1851 33.4328 21.9145C32.6255 24.6438 31.1481 27.1279 29.1351 29.1405C27.1221 31.1531 24.6374 32.6302 21.9075 33.4373C19.1775 34.2444 16.289 34.3558 13.5049 33.7615ZM11.5805 30.4306C12.5335 30.8243 13.5391 31.1157 14.584 31.2968L10.7142 27.4278C10.8953 28.4725 11.1867 29.4752 11.5805 30.4306ZM18.4433 31.4438C19.49 31.3454 20.5227 31.1324 21.5228 30.8086L11.4834 20.774C11.1298 21.7246 10.8695 22.7074 10.7063 23.7085L18.4433 31.4438ZM24.1062 29.6799C24.8859 29.2442 25.621 28.735 26.3063 28.168L14.2243 16.0913C13.6505 16.7694 13.135 17.4947 12.6832 18.2594L24.1036 29.6799H24.1062ZM28.1624 26.3097C28.7295 25.6272 29.2388 24.8923 29.6746 24.1127L18.2542 12.6896C17.4881 13.1407 16.7618 13.6561 16.0831 14.2303L28.1598 26.3097H28.1624ZM30.8035 21.5273C31.1212 20.5456 31.3391 19.5167 31.4389 18.451L23.7019 10.7157C22.6885 10.8811 21.7066 11.1436 20.7667 11.4927L30.8035 21.5299V21.5273ZM31.2919 14.5926C31.1134 13.5631 30.8228 12.5562 30.4255 11.5898C29.4589 11.1924 28.4518 10.902 27.4221 10.7236L31.2919 14.5926Z" fill="#61E786" />
            </svg>
            <h2 className="mb-4">Transparency</h2>
            <p className="">Clear, honest communication and open pricing are fundamental to earning trust and enabling informed healthcare decisions.</p>
          </div>
          <div className="col">
            <svg className='mb-4' xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 55 53" fill="none">
              <path d="M11.1829 10.1621C12.8733 10.1621 14.2436 8.79174 14.2436 7.10131C14.2436 5.41089 12.8733 4.04053 11.1829 4.04053C9.49243 4.04053 8.12207 5.41089 8.12207 7.10131C8.12207 8.79174 9.49243 10.1621 11.1829 10.1621Z" fill="#61E786" />
              <path d="M46.883 19.675C48.5735 19.675 49.9438 18.3047 49.9438 16.6143C49.9438 14.9238 48.5735 13.5535 46.883 13.5535C45.1926 13.5535 43.8223 14.9238 43.8223 16.6143C43.8223 18.3047 45.1926 19.675 46.883 19.675Z" fill="#61E786" />
              <path d="M20.3577 40.7781C22.0481 40.7781 23.4184 39.4077 23.4184 37.7173C23.4184 36.0269 22.0481 34.6565 20.3577 34.6565C18.6672 34.6565 17.2969 36.0269 17.2969 37.7173C17.2969 39.4077 18.6672 40.7781 20.3577 40.7781Z" fill="#61E786" />
              <path d="M5.50679 17.4102L8.65022 14.6412L13.5822 14.4392L16.6113 17.3235L17.3092 21.3841L4.9834 21.376L5.50679 17.4102ZM41.271 26.9252L44.4155 24.1562L49.3474 23.9542L52.3756 26.8384L53.0744 30.8991L40.7476 30.8919L41.271 26.9252ZM14.7381 48.0262L17.8815 45.2572L22.8145 45.0552L25.8426 47.9395L26.5405 52.0001L14.2147 51.992L14.7381 48.0262Z" fill="#61E786" />
              <path d="M11.1829 10.1621C12.8733 10.1621 14.2436 8.79174 14.2436 7.10131C14.2436 5.41089 12.8733 4.04053 11.1829 4.04053C9.49243 4.04053 8.12207 5.41089 8.12207 7.10131C8.12207 8.79174 9.49243 10.1621 11.1829 10.1621Z" stroke="#61E786" stroke-width="2.5" stroke-miterlimit="10" />
              <path d="M5.06055 20.3647C5.06055 20.3647 6.08081 15.9664 8.12133 14.9461C10.1619 13.9258 12.2024 13.9258 14.2429 14.9461C16.2834 15.9664 17.3037 20.3647 17.3037 20.3647" stroke="#61E786" stroke-width="2.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M46.883 19.675C48.5735 19.675 49.9438 18.3047 49.9438 16.6143C49.9438 14.9238 48.5735 13.5535 46.883 13.5535C45.1926 13.5535 43.8223 14.9238 43.8223 16.6143C43.8223 18.3047 45.1926 19.675 46.883 19.675Z" stroke="#61E786" stroke-width="2.5" stroke-miterlimit="10" />
              <path d="M40.7607 29.8779C40.7607 29.8779 41.781 25.4795 43.8215 24.4593C45.862 23.439 47.9026 23.439 49.9431 24.4593C51.9836 25.4795 53.0039 29.8769 53.0039 29.8769" stroke="#61E786" stroke-width="2.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M20.3577 40.7781C22.0481 40.7781 23.4184 39.4077 23.4184 37.7173C23.4184 36.0269 22.0481 34.6565 20.3577 34.6565C18.6672 34.6565 17.2969 36.0269 17.2969 37.7173C17.2969 39.4077 18.6672 40.7781 20.3577 40.7781Z" stroke="#61E786" stroke-width="2.5" stroke-miterlimit="10" />
              <path d="M14.236 50.9807C14.236 50.9807 15.2563 46.5824 17.2968 45.5621C19.3373 44.5418 21.3778 44.5418 23.4183 45.5621C25.4589 46.5824 26.4791 50.9797 26.4791 50.9797M43.3736 10.3008C39.0692 5.223 32.6436 2 25.466 2C22.6399 2 19.9321 2.49993 17.4233 3.4151M29.9888 48.4964C38.3682 46.8599 45.152 40.7658 47.7689 32.7823M2.08876 23.4132C2.02957 24.0959 1.99996 24.7808 2 25.466C2 33.6016 6.14022 40.7699 12.4291 44.9805" stroke="#61E786" stroke-width="2.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <h2 className="mb-4">Collaboration</h2>
            <p className="">We unify hospitals, caregivers, financial institutions, and patients to create a connected healthcare ecosystem focused on positive outcomes.</p>
          </div>
        </div>
      </div>

      <div className="team">
        <div className="teamheader">
          <p className="">We are PulseOne</p>
          <h1 className="">Meet the Team</h1>
        </div>
        <div className="row row-cols-1 row-cols-md-2 row-cols-xxl-3 g-5">

          <div className="col">
            <div className="memberimg">
              <img src="/salman.png" alt="" className="" />
            </div>
            <div className="memberinfo">
              <div className="">
                <p className="">Chief Executive Officer</p>
                <h3 className="">Salman Khan</h3>
                <p className="memberdesc">
                  Salman leads ZeenCare with a vision to make healthcare smarter, accessible, and patient-centric. With expertise in business leadership and healthcare partnerships, he drives growth by aligning innovation with impact.
                </p>
              </div>
              <div className="linkedin">
                <a
                  href="https://www.linkedin.com/in/akash-rana-635347228/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/linkedin.svg" alt="LinkedIn" />
                </a>
              </div>
            </div>

          </div>

 <div className="col">
            <div className="memberimg">
              <img src="/akash.webp" alt="" className="" />
            </div>
            <div className="memberinfo">
              <div className="">
                <p className="">Chief Strategy Officer</p>
                <h3 className="">Akash Rana</h3>
                <p className="memberdesc">
                  Akash is the architect behind ZeenCare’s long-term roadmap. Combining deep market insight with a systems-thinking approach, he designs strategies that bridge healthcare delivery with financial access.
                </p>
              </div>
              <div className="linkedin">
                <a
                  href="https://www.linkedin.com/in/akash-rana-635347228/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/linkedin.svg" alt="LinkedIn" />
                </a>
              </div>

            </div>


          </div>
          
          <div className="col">
            <div className="memberimg">
              <img src="/himanshuu.webp" alt="" className="" />
            </div>
            <div className="memberinfo">
              <div className="">
                <p className="">Chief Product Officer</p>
                <h3 className="">Himanshu Singh</h3>
                <p className="memberdesc">
                  Armed with a passion for solving real problems for hospitals and patients - Himanshu leads product innovation at ZeenCare, bringing together technology, usability, and healthcare workflows into powerful digital solutions.
                </p>
              </div>
              <div className="linkedin">
                <a
                  href="https://www.linkedin.com/in/himanshusingh81/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/linkedin.svg" alt="LinkedIn" />
                </a>
              </div>

            </div>


          </div>
         

          <div className="col">
            <div className="memberimg">
              <img src="/sunnyboss.png" alt="" className="" />
            </div>
            <div className="memberinfo">
              <div className="">
                <p className="">Technology Lead, Product Development</p>
                <h3 className="">Prashant Yadav</h3>
                <p className="memberdesc">
                  Prashant is ZeenCare’s Technology Lead, driving product development and the frontend team. He delivers scalable solutions, champions innovation, ensures quality, and fosters seamless cross-functional collaboration.
                </p>
              </div>
              <div className="linkedin">
                <a
                  href="https://www.linkedin.com/in/iprashantyadav/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/linkedin.svg" alt="LinkedIn" />
                </a>
              </div>
            </div>



          </div>
          <div className="col">
            <div className="memberimg">
              <img src="/ulhass.webp" alt="" className="" />
            </div>
            <div className="memberinfo">
              <div className="">
                <p className="">Product Design Lead</p>
                <h3 className="">Ulhas Abraham</h3>
                <p className="memberdesc">
                  Ulhas is a Product Designer at ZeenCare. His role involves leading UX research and translating insights into user-centered designs. He ensures intuitive experiences, drives design quality, and collaborates across teams to align solutions with real patient needs.
                </p>
              </div>
              <div className="linkedin">
                <a
                  href="https://www.linkedin.com/in/ulhas-abraham/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/linkedin.svg" alt="LinkedIn" />
                </a>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="memberimg">
              <img src="/prachi.webp" alt="" className="" />
            </div>
            <div className="memberinfo">
              <div className="">
                <p className="">Product & Brand Experience</p>
                <h3 className="">Prachi Deopa</h3>
                <p className="memberdesc">
                  Prachi creates seamless digital experiences by blending design, usability, and brand identity. With strong frontend expertise, I ensure products are intuitive, visually consistent, and engaging—strengthening customer trust and aligning user interactions with overall brand experience.                   </p>
              </div>
              <div className="linkedin">
                <a
                  href="https://www.linkedin.com/in/prachi-deopa-93abb4242/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src="/linkedin.svg" alt="LinkedIn" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="news">
        <div className="text-center newsheader">
          <p className="">Blog</p>
          <h1 className="">News from PulseOne</h1>
          <p className="">See what we're building towards</p>
        </div>
        <div className=" row row-cols-1 row-cols-md-2 row-cols-xxl-3 g-5 newscard">
          <div className="col">
            <div className="newsimage">
              <img src="/blog1.png" alt="" className="" />
            </div>
            <div className="newsdesc">
              <div className="newscat">
                <p className="newstag">Stories</p>
                <span className="">•</span>
                <p className="">5 mins read</p>
              </div>

              <h2 className="">Bridging Healthcare Gaps in Small Town India</h2>
              <p className="">Hear stories like Ramesh, a father who struggled to find and afford care for his daughter, to how the platform now allows families to access transparent treatment information, instant financing, and connected hospitals in their region.</p>

            </div>
            <p className="readmore">Read more <svg className='readmoreicon' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9.38672 6.67285C9.48754 6.67285 9.56452 6.70326 9.64258 6.78125L14.5869 11.7256C14.6408 11.7795 14.666 11.8215 14.6777 11.8496V11.8506C14.6925 11.8861 14.7012 11.9259 14.7012 11.9746C14.7012 12.0233 14.6925 12.0631 14.6777 12.0986V12.0996C14.666 12.1277 14.6408 12.1697 14.5869 12.2236L9.61816 17.1924C9.54039 17.2702 9.47326 17.292 9.39258 17.2891C9.29855 17.2856 9.21769 17.2537 9.13184 17.168C9.05371 17.0898 9.02246 17.013 9.02246 16.9121C9.02246 16.8112 9.05371 16.7344 9.13184 16.6562L13.8135 11.9746L9.10645 7.26758C9.02878 7.18988 9.00684 7.12357 9.00977 7.04297C9.01321 6.9487 9.04578 6.86731 9.13184 6.78125C9.20976 6.70344 9.28613 6.67293 9.38672 6.67285Z" fill="black" stroke="black" />
            </svg>
            </p>

          </div>
          <div className="col">
            <div className="newsimage">
              <img src="/blog2.png" alt="" className="" />
            </div>
            <div className="newsdesc">
              <div className="newscat">
                <p className="newstag">Transformation</p>
                <span className="">•</span>
                <p className="">5 mins read</p>
              </div>

              <h2 className="">Digital Hospital Networks: Why No Clinic Should Stand Alone</h2>
              <p className="">Learn how the PulseOne Unity platform is enabling digital transformation for hospitals in remote locations. This post features interviews with front-line healthcare staff and administrators.</p>

            </div>
            <p className="readmore">Read more <svg className='readmoreicon' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9.38672 6.67285C9.48754 6.67285 9.56452 6.70326 9.64258 6.78125L14.5869 11.7256C14.6408 11.7795 14.666 11.8215 14.6777 11.8496V11.8506C14.6925 11.8861 14.7012 11.9259 14.7012 11.9746C14.7012 12.0233 14.6925 12.0631 14.6777 12.0986V12.0996C14.666 12.1277 14.6408 12.1697 14.5869 12.2236L9.61816 17.1924C9.54039 17.2702 9.47326 17.292 9.39258 17.2891C9.29855 17.2856 9.21769 17.2537 9.13184 17.168C9.05371 17.0898 9.02246 17.013 9.02246 16.9121C9.02246 16.8112 9.05371 16.7344 9.13184 16.6562L13.8135 11.9746L9.10645 7.26758C9.02878 7.18988 9.00684 7.12357 9.00977 7.04297C9.01321 6.9487 9.04578 6.86731 9.13184 6.78125C9.20976 6.70344 9.28613 6.67293 9.38672 6.67285Z" fill="black" stroke="black" />
            </svg>
            </p>

          </div>
          <div className="col">
            <div className="newsimage">
              <img src="/blog3.png" alt="" className="" />
            </div>
            <div className="newsdesc">
              <div className="newscat">
                <p className="newstag">Finance</p>
                <span className="">•</span>
                <p className="">5 mins read</p>
              </div>

              <h2 className="">Patient Financing: The Lifeline That Saves Lives</h2>
              <p className="">Hear from families whose care was made possible by PulseOne’s embedded loan approval, and discover the technology and partnerships behind affordable, accessible healthcare funding for all.</p>
            </div>
            <p className="readmore">Read more <svg className='readmoreicon' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9.38672 6.67285C9.48754 6.67285 9.56452 6.70326 9.64258 6.78125L14.5869 11.7256C14.6408 11.7795 14.666 11.8215 14.6777 11.8496V11.8506C14.6925 11.8861 14.7012 11.9259 14.7012 11.9746C14.7012 12.0233 14.6925 12.0631 14.6777 12.0986V12.0996C14.666 12.1277 14.6408 12.1697 14.5869 12.2236L9.61816 17.1924C9.54039 17.2702 9.47326 17.292 9.39258 17.2891C9.29855 17.2856 9.21769 17.2537 9.13184 17.168C9.05371 17.0898 9.02246 17.013 9.02246 16.9121C9.02246 16.8112 9.05371 16.7344 9.13184 16.6562L13.8135 11.9746L9.10645 7.26758C9.02878 7.18988 9.00684 7.12357 9.00977 7.04297C9.01321 6.9487 9.04578 6.86731 9.13184 6.78125C9.20976 6.70344 9.28613 6.67293 9.38672 6.67285Z" fill="black" stroke="black" />
            </svg>
            </p>
          </div>
        </div>

        <div className="aboutlast">
          <Link to="/blog">
            <button className='aboutbtn'>View All</button>
          </Link>
        </div>
      </div>

      <div className="row newsletter">
        <div className="col-12 col-xxl-6 newsleft">
          <h1 className="">Join our newsletter</h1>
          <p className="">Stay in the know about our work.</p>
        </div>

        <div className="newsright col-12 col-xxl-6">
          <div className="newsrightchild">
            <div className="newsrightinner">
              <input type="text" className="" placeholder='Enter your email' />
              <button className="">Sign Up</button>
            </div>
            <p className="newsletter-terms">
              By clicking Sign Up you're confirming that you agree with our <span style={{ textDecoration: "underline" }}>Terms and Conditions</span>.
            </p>
          </div>


        </div>

        <div className="newsrightt col-12 col-xxl-6">
          <div className="newsrighttinner">
            <input type="text" className="" placeholder='Enter your email' />
            <button className="">Sign Up</button>
            <p className="">By clicking Sign Up you're confirming that you agree with our Terms and Conditions.</p>
          </div>
        </div>

      </div>
    </div>


  )
}

export default App

