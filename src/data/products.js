import React from "react";
import laptop from "../assets/laptop.jpg";
import Iphone2 from "../assets/Iphone2.jpg";
import headphones from "../assets/headphones.jpg";
import smartwatch from "../assets/smartwatch.jpg";
import fantasy from "../assets/fantasy.jpg";
import scifi from "../assets/scifi.jpg";
import thoughts from "../assets/thoughts.jpg";
import biography from "../assets/biography.jpg";
import toaster from "../assets/toaster.jpg";
import blender from "../assets/blender.jpg";
import coffee from "../assets/coffee.jpg";
import vacum from "../assets/vacum.jpg";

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
