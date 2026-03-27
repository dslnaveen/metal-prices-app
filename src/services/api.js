export const fetchMetalPrice = (metalName) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = {
        Gold: { price: 6000, open: 5900, close: 5950 },
        Silver: { price: 75, open: 70, close: 72 },
        Platinum: { price: 2500, open: 2450, close: 2480 },
        Palladium: { price: 3000, open: 2900, close: 2950 }
      };

      if (Math.random() < 0.1) {
        reject("Something went wrong");
      } else {
        resolve({
          name: metalName,
          ...data[metalName],
          time: new Date().toLocaleTimeString()
        });
      }
    }, 1000);
  });
};