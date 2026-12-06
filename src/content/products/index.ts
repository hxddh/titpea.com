// Every product, in site order. Adding a product means adding its file and one line here.
import type { Product } from "../schema";
import s3TurboList from "./s3-turbo-list";
import storageAgentWorkbench from "./storage-agent-workbench";
import sonde from "./sonde";
import storageops from "./storageops";
import httpmon from "./httpmon";
import lenslet from "./lenslet";
import oprobe from "./oprobe";
import corecut from "./corecut";
import pagewise from "./pagewise";
import pulse from "./pulse";
import readout from "./readout";
import worldMachine from "./world-machine";
import worldClock from "./world-clock";
import doubanMovieRating from "./douban-movie-rating";
import agentRadar from "./agent-radar";
import pressrun from "./pressrun";
import goban from "./goban";
import gobanStudio from "./goban-studio";
import chessboard from "./chessboard";
import paperSudoku from "./paper-sudoku";
import easierBookmarks from "./easier-bookmarks";
import bilingual from "./bilingual";

export const products: Product[] = [
  s3TurboList,
  storageAgentWorkbench,
  sonde,
  storageops,
  httpmon,
  lenslet,
  oprobe,
  corecut,
  pulse,
  readout,
  agentRadar,
  pressrun,
  pagewise,
  worldClock,
  doubanMovieRating,
  easierBookmarks,
  bilingual,
  worldMachine,
  goban,
  gobanStudio,
  chessboard,
  paperSudoku,
];
