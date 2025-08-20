export interface PropertyData {
    image: string
    title: string
    subtitle: string
    badge: string
    badgeColor?: "primary" | "secondary" | "error" | "warning" | "info" | "success"
  }
  
  export const propertyData: PropertyData[] = [
    {
      image: "/images/property1.jpg",
      title: "Urban Prime Plaza Premiere",
      subtitle: "MOST CLICKED",
      badge: "MOST CLICKED",
      badgeColor: "primary",
    },
    {
      image: "/images/property2.png",
      title: "Urban Prime Plaza Premiere",
      subtitle: "MOST WATCHLISTED",
      badge: "MOST WATCHLISTED",
      badgeColor: "info",
    },
    {
      image: "/images/property3.png",
      title: "Urban Prime Plaza Premiere",
      subtitle: "HOTTEST LISTING",
      badge: "HOTTEST LISTING",
      badgeColor: "error",
    },
  ]
  