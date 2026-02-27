"use client";

import CONSTANTS from "../constants";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export type FilterKey = (typeof CONSTANTS.FILTERS)[number]["key"];
