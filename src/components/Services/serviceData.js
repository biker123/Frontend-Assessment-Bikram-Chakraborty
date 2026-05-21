import ShopNewVehicles from "../../assets/cta_01.png";
import ShopUsedVehicles from "../../assets/cta_02.png";
import ServiceCenter from "../../assets/book_white.png";
import Specials from "../../assets/cta_04.png";

export const servicesData = [
    {
        id: 1,
        title: "Shop New Vehicles",
        icon: ShopNewVehicles,
        imageHoverActive: ServiceCenter,
        active: false,
    },
    {
        id: 2,
        title: "Shop Used Vehicles",
        icon: ShopUsedVehicles,
        imageHoverActive: ServiceCenter,
        active: false,
    },
    {
        id: 3,
        title: "Service Center",
        icon: ShopUsedVehicles,
        imageHoverActive: ServiceCenter,
        active: false,
    },
    {
        id: 4,
        title: "Specials",
        icon: Specials,
        imageHoverActive: ServiceCenter,
        active: false,
    },
];
