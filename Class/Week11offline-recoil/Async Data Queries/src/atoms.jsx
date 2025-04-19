import { atom, selector } from "recoil";
import axios from 'axios'


// step
// the default value for an atom needs to be syncronous, or it can be selector which  can be async
// Async Data Queries
// read the recoil docs IMPORTANT
// default will be a selector and inside it the get fn can be async
export const notifications = atom({
    key: "networkAtom",
    default: selector({
        key: "networkAtomSelector",
        get: async () => {
            const res = await axios.get("http://localhost:3000/notification")
            return res.data

        }
    })

});
export const totalNotificationSelector = selector({
    key: "totalNotificationSelector",
    get: ({get}) => {
        const allNotifications = get(notifications);
        return allNotifications.network + 
        allNotifications.jobs + 
        allNotifications.notifications + 
        allNotifications.messaging
    }
})