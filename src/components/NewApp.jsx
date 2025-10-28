// import React from "react";
// import classes from "./newapp.css"; // regular CSS import
// import ProductData from "./ProductPreview";

// function NewApp() {
//   const [selectedColorIndex, setSelectedColorIndex] = useState(0);
//   const currentHour = new Date().getHours() > 9 ? new Date().getHours() : '0' + new Date().getHours();
//   const currentMinutes= new Date().getMinutes() >0 ? new Date().getMinutes() : '0' + new Date().getMinutes();
//   const onColorClick = (index) => {
//   setPreviewImage(ProductData.colorOptions[index].imageUrl);
//   setSelectedColorIndex(index);
//   };


//   return (
//     <div className="App">
//       {/* Header */}
//       <header className="App-header">
//         <nav className="Topbar">
//           <img
//             src="https://cdndailyexcelsior.b-cdn.net/wp-content/uploads/2024/06/amozone.png"
//             alt="Amazon Logo"
//           />
//         </nav>
//       </header>

//       {/* Main Content */}
//       <div className="MainContainer">
//         {/* Left: Watch Preview */}
//         <div className="ProductPreview">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs-O_HK6jlDMGOAJHnifQLgwF5LpXovmEasg&s"
//             alt="Preview"
//           />
//           <div className={classes.FeatureData}>
//             <p>{`${currentHour}:${currentMinutes}`}</p>
//           </div>

//           {/* <div className={classes.HeartBeat}>
//             <p>78</p>
//           </div> */}
//         </div>

//         {/* Right: Product Details */}
//         <div className="ProductData">
//           <h1 className="ProductTitle">{ProductData.title}</h1>
//           <p className="ProductDescription">{ProductData.description}</p>

//           <h3 className="SelectionHeading">Select Color</h3>

//           {/* Inline color options */}
//           <div className="ColorOptions">
//             {ProductData.colorOptions.map((item, index) => (
//               <img
//                 key={index}
//                 className="ColorImage"
//                 src={item.imageUrl}
//                 alt={item.styleName}
//                 title={item.styleName}
//                 onClick={() => onColorClick(index)}
//               />
//             ))}
//           </div>
//           <h3 className={classes.SelectionHeading}>Features</h3>
          
//           <div>
//             <button className={classes.SelectedFeatureItem}>Time</button>

//             <button className={classes.FeatureItem}>Heart Rate</button>
//           </div>
//           <button className={classes.SelectedFeatureItem}>Buy Now</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default NewApp;

import React, { useState } from "react"; // ✅ Added useState import
import "./newapp.css";
import ProductData from "./ProductPreview";

function NewApp() {
  // ✅ State to track selected color and image
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [previewImage, setPreviewImage] = useState(
    ProductData.colorOptions[0].imageUrl
  );

  // ✅ Time display
  const currentHour =
    new Date().getHours() > 9
      ? new Date().getHours()
      : "0" + new Date().getHours();
  const currentMinutes =
    new Date().getMinutes() > 9
      ? new Date().getMinutes()
      : "0" + new Date().getMinutes();

  // ✅ When color is clicked
  const onColorClick = (index) => {
    setPreviewImage(ProductData.colorOptions[index].imageUrl);
    setSelectedColorIndex(index);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="App-header">
        <nav className="Topbar">
          <img
            src="https://cdndailyexcelsior.b-cdn.net/wp-content/uploads/2024/06/amozone.png"
            alt="Amazon Logo"
          />
        </nav>
      </header>

      {/* Main Content */}
      <div className="MainContainer">
        {/* Left: Watch Preview */}
        <div className="ProductPreview">
          <img src={previewImage} alt="Preview" />
          <div className="TimeSection">
            <p>{`${currentHour}:${currentMinutes}`}</p>
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="ProductData">
          <h1 className="ProductTitle">{ProductData.title}</h1>
          <p className="ProductDescription">{ProductData.description}</p>

          <h3 className="SelectionHeading">Select Color</h3>

          {/* ✅ Inline color options with click event */}
          <div className="ColorOptions">
            {ProductData.colorOptions.map((item, index) => (
              <img
                key={index}
                className={`ColorImage ${
                  index === selectedColorIndex ? "SelectedColor" : ""
                }`}
                src={item.imageUrl}
                alt={item.styleName}
                title={item.styleName}
                onClick={() => onColorClick(index)} // ✅ Click event
              />
            ))}
          </div>

          <h3 className="SelectionHeading">Features</h3>
          <div>
            <button className="SelectedFeatureItem">Time</button>
            <button className="FeatureItem">Heart Rate</button>
          </div>

          <button className="BuyNowButton">Buy Now</button>
        </div>
      </div>
    </div>
  );
}

export default NewApp;
