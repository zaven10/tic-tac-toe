import { DIFFICULTY } from "~/enums";

export interface IAuthUser {
  username: string;
  difficulty?: DIFFICULTY;
}
