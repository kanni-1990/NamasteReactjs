import React from "react";
import ReactDOM from "react-dom/client";

const resList= [
  {
    "id": 1,
    "resImage": "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsX29mZmljZV8yNF90aGVfcGljdHVyZV9vZl9jaGlja2VuX2JyaXlhbmlfbm9fbG9nb3NfdG9wX19kNTU0NjJjMC1hZDE0LTQ3ZTgtYmJkYS0zZDQ4NWQ1ZGU4ZDFfMS5qcGc.jpg",
    "resName": "Meghana Food",
    "cuisine": "Biryani, South India, Asian",
    "starRate": "4.4",
    "arriveTime": "33"
  },
  {
    "id": 2,
    "resImage": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/9/3/a6e60e54-a9bf-472c-92e1-1b0ad2faf923_1194334.jpg",
    "resName": "Paradise Biryani",
    "cuisine": "Biryani, Mughlai, North Indian",
    "starRate": "4.2",
    "arriveTime": "28"
  },
  {
    "id": 3,
    "resImage": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/az9ex7bhar9uwg5yhcdm",
    "resName": "Pista House",
    "cuisine": "Haleem, Hyderabadi, Grill",
    "starRate": "4.6",
    "arriveTime": "40"
  },
  {
    "id": 4,
    "resImage": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/qvui3cq6a8irmludkxxh",
    "resName": "Behrouz Biryani",
    "cuisine": "Royal Biryani, Persian, Arabic",
    "starRate": "4.3",
    "arriveTime": "35"
  },
  {
    "id": 5,
    "resImage": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2026/1/8/dddd6708-84eb-486b-a116-de1fdcfec47a_17105.JPG",
    "resName": "KFC",
    "cuisine": "Fried Chicken, Burgers, Fast Food",
    "starRate": "4.1",
    "arriveTime": "22"
  },
  {
    id: 6,
    resImage: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/bk26jkkqpg55veii0aj9",
    resName: "Shah Ghouse Hotel",
    cuisine: "Biryani, Kebabs, Hyderabadi",
    starRate: "4.5",
    arriveTime: "32"
  },
]

const HeaderComp = () => {
    return(
        <div className="header bg-[#001424] py-[1rem] px-[1.5rem] flex items-center justify-between">
            <div className="logo-container"> 
                <img src="https://edge.sitecorecloud.io/krollllc17006-kroll55bb-qaeabc-8aae/media/Logos/KROLL_SVG_White.svg?h=100&iar=0&w=100"  
                width={120} />
            </div>
            <div className="nav-items py-[1rem] px-[1.5rem]">
                <nav className="">
                    <ul className="flex items-center text-white text-lg gap-[1rem]">
                        <li>Home</li>
                        <li>About</li>
                        <li>Contact</li>
                        <li>
                            <svg
                                width="24" 
                                height="24" 
                                viewBox="0 0 24 24" 
                                fill="none" 
                                xmlns="http://www.w3.org/2000/svg"
                                stroke="white" 
                                >
                                <path d="M3 13L5 6H19L21 13" />
                                <path d="M5 18H19" />
                                <circle cx="7" cy="18" r="2" fill="white"/>
                                <circle cx="17" cy="18" r="2" fill="white"/>
                            </svg>
                        

                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}
const RestroCard = (props) => {
    const {resData} = props;
    const {resImage, resName, cuisine, starRate, arriveTime} = resData;
    return(
        <div className="res-card shadow-xl group overflow-hidden">
            <div className="res-img overflow-hidden h-[150px]">
                <img className="w-full h-full object-cover transform transition-transform duration-200 ease-out will-change-transfor group-hover:scale-110"
                    src={resImage}
                    width={200} 
                    height={100} 
                />
            </div>
            <div className="res-card-deatils p-4 gap-y-4 flex flex-col">
                <div className="res-title">
                    <h3 className="text-lg text-[#001424] font-bold">{resName}</h3>
                </div>
                <div className="res-sub-title">
                    <h4 className="text-base font-normal">{cuisine}</h4>
                </div>
                <div className="res-description flex items-center justify-between text-sm ">
                    <h5>{starRate} Star</h5>
                    <h6>{arriveTime} mins</h6>
                </div>
            </div>
        </div>
    )
}
const Body = () => {
    return(
        <div className="bodyContainer">
            <div className="search p-[1.5rem] bg-sky-200 container"> 
                <h2 className="text-xl">Search</h2>
            </div>
            <div className="res-container p-[1.5rem] grid grid-cols-4 gap-8">
                {
                    resList.map( (restaurent) => <RestroCard key={restaurent.id}  resData={restaurent} />)
                }
                {/* <RestroCard resData = {resList[0]} /> */}
            </div>
        </div>
    )
}
const AppLayout = () => {
    return(
        <>
            <HeaderComp />
            <Body />
        </>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppLayout />);