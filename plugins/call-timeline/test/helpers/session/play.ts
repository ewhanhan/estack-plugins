import { MOD } from "../../mod.ts";
import { NEXT_TURN } from "./calls.ts";
import { play } from "./player.ts";
import { CALLS } from "./scenario.ts";

await play({ mod: MOD, prompt: NEXT_TURN, scenario: CALLS });
