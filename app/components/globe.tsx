import React, { useEffect, useState, useRef } from "react";
import Globe from "react-globe.gl";

const GlobeComp = () => {
  const [popData, setPopData] = useState<any>([]);
  const [messages, setMessages] = useState<any>([]);
  const globeRef = useRef<any>(null);

  const ACCRA_COORDINATES = {
    lat: -6.6037,
    lng: -0.187,
    altitude: 2.0,
    beta: 95, // Controls pitch (vertical tilt) in degrees
    alpha: 10, // Controls rotation around the vertical axis
    gamma: 10, // Controls roll
  };

  const fetchHeatmap = async () => {
    try {
      const response = await fetch("https://frn.deadal.us/users/heatmap");
      const data = await response.json();

      const pnts = data?.map((x: any) => ({
        lat: +x?._id?.coordinates[1] || 0,
        lng: +x?._id?.coordinates[0] || 0,
        pop: 2008000,
      }));

      setPopData(pnts);
    } catch (error) {
      console.error("Error fetching heatmap data:", error);
    }
  };

  useEffect(() => {
    fetchHeatmap();

    const messageData = [
      // North America
      {
        lat: 40.7128,
        lng: -74.006,
        message: "Hello from New York! Anyone up for pizza? 🍕",
      },
      {
        lat: 34.0522,
        lng: -118.2437,
        message: "LA vibes... Hollywood is buzzing tonight! 🎬",
      },
      {
        lat: 43.6532,
        lng: -79.3832,
        message: "Toronto checking in! The CN Tower looks amazing! 🗼",
      },

      // Europe
      {
        lat: 51.5074,
        lng: -0.1278,
        message: "London calling! Tea time anyone? ☕",
      },
      {
        lat: 48.8566,
        lng: 2.3522,
        message: "Paris is magical tonight! The Eiffel Tower is sparkling ✨",
      },
      {
        lat: 52.52,
        lng: 13.405,
        message: "Berlin's nightlife is just getting started! 🎉",
      },
      {
        lat: 41.9028,
        lng: 12.4964,
        message: "When in Rome... Gelato time! 🍦",
      },

      // Asia
      {
        lat: 35.6762,
        lng: 139.6503,
        message: "Tokyo here! Shibuya is crowded as usual 🗾",
      },
      {
        lat: 22.3193,
        lng: 114.1694,
        message: "Hong Kong's skyline is breathtaking tonight 🌆",
      },
      {
        lat: 1.3521,
        lng: 103.8198,
        message: "Singapore foodie check! Anyone for laksa? 🍜",
      },
      {
        lat: 28.6139,
        lng: 77.209,
        message: "Delhi says namaste! Festival vibes in the air 🪔",
      },

      // Africa
      { lat: 5.6037, lng: -0.187, message: "Who's around me in Accra? 🌚" },
      {
        lat: -33.9249,
        lng: 18.4241,
        message: "Cape Town's Table Mountain looking majestic today 🏔️",
      },
      {
        lat: 30.0444,
        lng: 31.2357,
        message: "Cairo here! The pyramids are glowing in the sunset 🏛️",
      },
      {
        lat: -1.2921,
        lng: 36.8219,
        message: "Nairobi nights! Wildlife spotted near the city 🦁",
      },
      {
        lat: 31.6295,
        lng: -7.9811,
        message:
          "Marrakech vibes! The medina is bustling with energy tonight 🏮",
      },
      // {
      //   lat: 6.5244,
      //   lng: 3.3792,
      //   message: "Lagos check! Afrobeats playing everywhere 🎵",
      // },

      // Australia/Oceania
      {
        lat: -33.8688,
        lng: 151.2093,
        message: "Sydney Opera House putting on a show tonight 🎭",
      },
      {
        lat: -41.2865,
        lng: 174.7762,
        message: "Wellington here! Perfect day for Lord of the Rings tour 🧙‍♂️",
      },

      // South America
      {
        lat: -22.9068,
        lng: -43.1729,
        message: "Rio is alive! Beach day was perfect 🏖️",
      },
      {
        lat: -34.6037,
        lng: -58.3816,
        message: "Buenos Aires tango night! Anyone joining? 💃",
      },
      {
        lat: -12.0464,
        lng: -77.0428,
        message: "Lima calling! The food scene is incredible tonight 🥘",
      },
    ];
    setMessages(messageData);
  }, []);

  useEffect(() => {
    if (globeRef.current) {
      const controls = globeRef.current.controls();
      if (controls) {
        controls.enableZoom = false;
      }

      // Set the view with pitch
      globeRef.current.pointOfView(
        {
          ...ACCRA_COORDINATES,
        },
        0
      );
    }
  }, [globeRef.current]);

  return (
    <Globe
      ref={globeRef}
      globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
      heatmapsData={[popData]}
      heatmapPointLat="lat"
      heatmapPointLng="lng"
      heatmapPointWeight="pop"
      heatmapBandwidth={2.9}
      heatmapColorSaturation={2.8}
      enablePointerInteraction={false}
      backgroundColor={"#00000000"}
      height={1300}
      showAtmosphere={false}
      htmlElementsData={messages}
      // pointOfView={ACCRA_COORDINATES}
      htmlElement={(d: any) => {
        const el = document.createElement("div");
        const username = d.message.includes("London") ? "fast_dragon" : "user";

        // Create a root div that won't interfere with bubble styling
        el.innerHTML = `
          <div class="scale-50">
            <div class="bg-black bg-opacity-90 rounded-2xl p-4 min-w-[300px]">
              <div class="flex items-center gap-3 mb-2">
                <div class="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <span class="text-white text-lg">🙂</span>
                </div>
                <div>
                  <div class="text-white font-medium">${username}</div>
                  <div class="text-gray-400 text-sm">close</div>
                </div>
              </div>
              <p class="text-white text-lg leading-relaxed">${d.message}</p>
            </div>
          </div>
        `;

        return el;
      }}
    />
  );
};

export default GlobeComp;
