import {InfographicConfig} from "../engines/infographic/InfographicTypes";

export const populationBar: InfographicConfig = {
  type: "bar",
  title: "Pertumbuhan Penduduk",
  width: 900,
  height: 500,
  durationFrames: 60,
  showLabels: true,
  showValues: true,
  data: [
    {label: "2000", value: 40},
    {label: "2005", value: 55},
    {label: "2010", value: 68},
    {label: "2015", value: 82},
    {label: "2020", value: 100},
  ],
};

export const historicalLine: InfographicConfig = {
  type: "line",
  title: "Perubahan dari Masa ke Masa",
  width: 900,
  height: 500,
  durationFrames: 90,
  data: [
    {label: "1900", value: 20},
    {label: "1920", value: 35},
    {label: "1940", value: 30},
    {label: "1960", value: 65},
    {label: "1980", value: 80},
    {label: "2000", value: 100},
  ],
};

export const resourcePie: InfographicConfig = {
  type: "pie",
  title: "Distribusi Sumber Daya",
  width: 700,
  height: 500,
  durationFrames: 75,
  data: [
    {label: "A", value: 40, color: "#29B6F6"},
    {label: "B", value: 30, color: "#FF7043"},
    {label: "C", value: 20, color: "#FFD166"},
    {label: "D", value: 10, color: "#66BB6A"},
  ],
};

export const statisticCounter: InfographicConfig = {
  type: "counter",
  title: "Jumlah Penduduk",
  width: 700,
  height: 250,
  startValue: 0,
  value: 1250000,
  durationFrames: 90,
  prefix: "",
  suffix: " Jiwa",
  color: "#00E5FF",
};

export const developmentProgress: InfographicConfig = {
  type: "progress",
  title: "Tingkat Pembangunan",
  width: 700,
  height: 180,
  value: 78,
  maxValue: 100,
  durationFrames: 60,
  color: "#00E5FF",
};

export const historicalTimeline: InfographicConfig = {
  type: "timeline",
  title: "Garis Waktu Sejarah",
  width: 1100,
  height: 400,
  durationFrames: 120,
  data: [
    {label: "Awal", value: 1900, year: "1900", description: "Peristiwa pertama"},
    {label: "Perubahan", value: 1928, year: "1928", description: "Masa perubahan"},
    {label: "Perjuangan", value: 1945, year: "1945", description: "Momen penting"},
    {label: "Modern", value: 2000, year: "2000", description: "Era modern"},
  ],
};

export const comparisonExample: InfographicConfig = {
  type: "comparison",
  title: "Perbandingan Data",
  width: 900,
  height: 450,
  durationFrames: 75,
  data: [
    {label: "Kelompok A", value: 80, color: "#29B6F6"},
    {label: "Kelompok B", value: 55, color: "#FF7043"},
    {label: "Kelompok C", value: 95, color: "#FFD166"},
  ],
};
