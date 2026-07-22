#!/usr/bin/env node
import { runTui } from "../src/tui.js";

await runTui(process.stdin, process.stdout);
