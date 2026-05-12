import React from "react";
import laptop from "/src/assets/laptop.jpg";
import Iphone2 from "/src/assets/Iphone2.jpg";
import headphones from "/src/assets/headphones.jpg";
import smartwatch from "/src/assets/smartwatch.jpg";
import fantasy from "/src/assets/fantasy.jpg";
import scifi from "/src/assets/scifi.jpg";
import thoughts from "/src/assets/thoughts.jpg";
import biography from "/src/assets/biography.jpg";
import toaster from "/src/assets/toaster.jpg";
import blender from "/src/assets/blender.jpg";
import coffee from "/src/assets/coffee.jpg";
import vacum from "/src/assets/vacum.jpg";

const products = [
  {
    title: "Electronics",
    items: [
      {
        name: "Laptop",
        price: 1200.0,
        rating: 4.5,
        image: laptop,
      },
      {
        name: "Smartphone",
        price: 799.99,
        rating: 4.7,
        image: Iphone2,
      },
      {
        name: "Headphones",
        price: 199.99,
        rating: 4.2,
        image: headphones,
      },
      {
        name: "Smartwatch",
        price: 249.0,
        rating: 4.0,
        image: smartwatch,
      },
    ],
  },
  {
    title: "Books",
    items: [
      {
        name: "Fantasy Novel",
        price: 15.5,
        rating: 4.8,
        image: fantasy,
      },
      {
        name: "Sci-Fi Thriller",
        price: 12.99,
        rating: 4.3,
        image: scifi,
      },
      {
        name: "Cookbook",
        price: 25.0,
        rating: 4.6,
        image: thoughts,
      },
      {
        name: "Biography",
        price: 18.75,
        rating: 4.1,
        image: biography,
      },
    ],
  },
  {
    title: "Home & Kitchen",
    items: [
      {
        name: "Coffee Maker",
        price: 85.0,
        rating: 4.4,
        image: coffee,
      },
      {
        name: "Blender",
        price: 59.99,
        rating: 3.9,
        image: blender,
      },
      {
        name: "Toaster",
        price: 34.99,
        rating: 4.0,
        image: toaster,
      },
      {
        name: "Vacuum Cleaner",
        price: 150.0,
        rating: 4.2,
        image: vacum,
      },
    ],
  },
];

export default products;
