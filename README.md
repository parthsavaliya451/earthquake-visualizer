Installation and Running the Project
step 1:
git clone https://github.com/parthsavaliya451/earthquake-visualizer.git
cd earthquake-visualizer

step 2:
npm i 

step 3:
npm run dev




Earthquake Data Visualization Project

This project is a React + TypeScript web application that loads the latest monthly earthquake data from the USGS CSV feed. It displays the data in a responsive two-panel layout:

Left Panel: An interactive scatter chart built with Recharts. Users can select any numeric column for the X-axis and Y-axis using dropdown menus.

Right Panel: A fully scrollable table that shows the entire dataset, supporting both horizontal and vertical scrolling.

Library	Purpose
React / ReactDOM ----	Frontend UI framework
TypeScript    -------	Type safety and cleaner development
Axios	----------------Fetching the CSV earthquake data
Recharts-------------	Scatter chart visualization
Bootstrap-----------	Grid layout and basic structure
TailwindCSS	----------Utility classes for styling and responsiveness
Vite	----------------Fast dev server and build tool

AI tools  were used to assist with:
Debugging issues with Recharts imports
Resolving conflicts between TailwindCSS and Bootstrap
Fixing Vite configuration errors
Helping generate a clear and complete README file