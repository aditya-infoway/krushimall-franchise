import { accounting } from "./segments/accounting";
import { battery } from "./segments/battery";
import { dashboards } from "./segments/dashboards";
import { goodcontrol } from "./segments/goodscontrol";
import { implement } from "./segments/implement";
import { irrigation } from "./segments/irrigation";
import { leadmaster } from "./segments/leadmaster";

import { logout } from "./segments/logout";
import { tyre } from "./segments/tyre";
import { usermaster } from "./segments/usermaster";
export const navigation = [
  dashboards,
  battery,
  tyre,
  irrigation,
  implement,
  leadmaster,
  goodcontrol,
  accounting,
  usermaster,
  logout,
];
