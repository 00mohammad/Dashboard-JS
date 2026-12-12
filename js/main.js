// ===============================
// Mobile Sidebar
// ===============================

let burgerMenu = document.querySelector(".burger_menu");
let sidebar = document.querySelector("aside");
let bgCover = document.querySelector(".bg_cover");

burgerMenu.addEventListener("click", () => {
  sidebar.classList.add("d_block");
  bgCover.classList.add("d_block");
});

bgCover.addEventListener("click", () => {
  sidebar.classList.remove("d_block");
  bgCover.classList.remove("d_block");
});

// ===============================
// ApexCharts
// ===============================

let options = {
  chart: {
    type: "area",
    fontFamily: "Raleway",
    height: 350,
  },

  series: [
    {
      name: "فروش",
      data: [30, 40, 35, 50, 49, 60, 70, 91, 125, 12, 14, 15],
    },
  ],

  xaxis: {
    categories: [
      1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002,
    ],

    axisBorder: {
      show: true,
      color: "#31353F",
      height: 1,
      width: "100%",
    },

    axisTicks: {
      show: false,
    },
  },

  dataLabels: {
    enabled: false,
  },

  colors: ["#3A6FF8"],

  fill: {
    colors: ["#3A6FF8"],
    type: "gradient",

    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.5,
      opacityTo: 0.05,
      stops: [0, 100],
    },
  },
};

let chartElement = document.querySelector("#chart_bitcoin_btc");

let chart = new ApexCharts(chartElement, options);

chart.render();

// ===============================
// Chart Filter
// ===============================

let oneMonth = document.querySelector("#seconde_btn");
let oneBtn = document.querySelector("#one_btn");

oneMonth.addEventListener("click", () => {
  chart.updateSeries([
    {
      name: "فروش",
      data: [740, 460, 35, 50, 49, 60, 70, 91, 125, 12, 14, 15],
    },
  ]);
});

oneBtn.addEventListener("click", () => {
  chart.updateSeries([
    {
      name: "فروش",
      data: [30, 40, 35, 50, 49, 60, 70, 91, 125, 12, 14, 15],
    },
  ]);
});
