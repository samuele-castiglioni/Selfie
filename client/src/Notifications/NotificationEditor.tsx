
import dayjs, {Dayjs} from "dayjs"
import { RRuleData } from "../RRule/RRuleEditor"

export type NotificationData = {
  repeat: RRuleData | {type: 'date', dtStart: Dayjs},
  methods: [string]
}