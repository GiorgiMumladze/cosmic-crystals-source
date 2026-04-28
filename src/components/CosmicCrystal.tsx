import './CosmicCrystal.css';
import { FaCoins } from "react-icons/fa6";
import { useState, useRef, useEffect } from 'react';
import { GiSoundOn } from "react-icons/gi";
import { GoLaw } from "react-icons/go";

type cosmicCrystal = {
  id: number;
  level: number;
  health: number;
  maxHealth: number;
  image: string;
}

type cosmicMiner = {
  id: number;
  opened: boolean;
  level: number;
  purchased: boolean;
}

type cosmicDrone = {
  id: number;
  side: "left" | "right";
  opened: boolean;
  level: number;
  purchased: boolean;
}

function CosmicCrystal() {

  const crystals: cosmicCrystal[] = [
    { id: 1, level: 1, health: 30000, maxHealth: 30000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-1.png' },
    { id: 2, level: 2, health: 50000, maxHealth: 50000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-2.png' },
    { id: 3, level: 3, health: 100000, maxHealth: 100000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-3.png' },
    { id: 4, level: 4, health: 180000, maxHealth: 180000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-4.png' },
    { id: 5, level: 5, health: 300000, maxHealth: 300000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-5.png' },
    { id: 6, level: 6, health: 500000, maxHealth: 500000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-6.png' },
    { id: 7, level: 7, health: 800000, maxHealth: 800000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-7.png' },
    { id: 8, level: 8, health: 1200000, maxHealth: 1200000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-8.png' },
    { id: 9, level: 9, health: 1800000, maxHealth: 1800000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-9.png' },
    { id: 10, level: 10, health: 2500000, maxHealth: 2500000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-10.png' },
    { id: 11, level: 11, health: 3500000, maxHealth: 3500000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-11.png' },
    { id: 12, level: 12, health: 5000000, maxHealth: 5000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-12.png' },
    { id: 13, level: 13, health: 7000000, maxHealth: 7000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-13.png' },
    { id: 14, level: 14, health: 10000000, maxHealth: 10000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-14.png' },
    { id: 15, level: 15, health: 14000000, maxHealth: 14000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-15.png' },
    { id: 16, level: 16, health: 20000000, maxHealth: 20000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-16.png' },
    { id: 17, level: 17, health: 28000000, maxHealth: 28000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-17.png' },
    { id: 18, level: 18, health: 40000000, maxHealth: 40000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-18.png' },
    { id: 19, level: 19, health: 55000000, maxHealth: 55000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-19.png' },
    { id: 20, level: 20, health: 75000000, maxHealth: 75000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-20.png' },
    { id: 21, level: 21, health: 100000000, maxHealth: 100000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-21.png' },
    { id: 22, level: 22, health: 140000000, maxHealth: 140000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-22.png' },
    { id: 23, level: 23, health: 200000000, maxHealth: 200000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-23.png' },
    { id: 24, level: 24, health: 280000000, maxHealth: 280000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-24.png' },
    { id: 25, level: 25, health: 400000000, maxHealth: 400000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-25.png' },
    { id: 26, level: 26, health: 550000000, maxHealth: 550000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-26.png' },
    { id: 27, level: 27, health: 800000000, maxHealth: 800000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-27.png' },
    { id: 28, level: 28, health: 1100000000, maxHealth: 1100000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-28.png' },
    { id: 29, level: 29, health: 1500000000, maxHealth: 1500000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-29.png' },
    { id: 30, level: 30, health: 2000000000, maxHealth: 2000000000, image: 'images/cosmic-crystals/cosmic-crystals-crystal-level-30.png' },
  ];

  const [cosmicCrystalShopOpen, setCosmicCrystalShopOpen] = useState(false);
  const [cosmicCrystalTechOpen, setCosmicCrystalTechOpen] = useState(false);
  const [cosmicCrystalGoldOpen, setCosmicCrystalGoldOpen] = useState(false);


  // MINERS <3
  const defaultMiners = [
    { id: 1, opened: false, level: 1, purchased: false },
    { id: 2, opened: false, level: 1, purchased: false },
    { id: 3, opened: false, level: 1, purchased: false },
    { id: 4, opened: false, level: 1, purchased: false },
    { id: 5, opened: false, level: 1, purchased: false },
    { id: 6, opened: false, level: 1, purchased: false },
  ];
  const [cosmicCrystalMiners, setCosmicCrystalMiners] = useState(() => {
    const saved = localStorage.getItem("cosmicCrystalMiners");
    return saved ? JSON.parse(saved) : defaultMiners;
  });
  useEffect(() => {
    localStorage.setItem(
      "cosmicCrystalMiners",
      JSON.stringify(cosmicCrystalMiners)
    );
  }, [cosmicCrystalMiners]);


  // DRONES <3
  const defaultDrones = [
    { id: 1, side: "left", opened: false, level: 1, purchased: false },
    { id: 2, side: "left", opened: false, level: 1, purchased: false },
    { id: 3, side: "right", opened: false, level: 1, purchased: false },
    { id: 4, side: "right", opened: false, level: 1, purchased: false },
  ];
  const [cosmicCrystalDrones, setCosmicCrystalDrones] = useState(() => {
    const saved = localStorage.getItem("cosmicCrystalDrones");
    return saved ? JSON.parse(saved) : defaultDrones;
  });
  useEffect(() => {
    localStorage.setItem(
      "cosmicCrystalDrones",
      JSON.stringify(cosmicCrystalDrones)
    );
  }, [cosmicCrystalDrones]);

  // CURRENT CRYSTAL INDEX <3
  const [currentCrystalIndex, setCurrentCrystalIndex] = useState(() => {
    const saved = localStorage.getItem("currentCrystalIndex");
    return saved !== null ? JSON.parse(saved) : 0;
  });
  useEffect(() => {
    localStorage.setItem(
      "currentCrystalIndex",
      JSON.stringify(currentCrystalIndex)
    );
  }, [currentCrystalIndex]);


  // CURRENT HEALTH <3
  const [currentHealth, setCurrentHealth] = useState(() => {
    const saved = localStorage.getItem("cosmicCrystalCurrentHealth");
    return saved !== null ? JSON.parse(saved) : crystals[0].health;
  });
  useEffect(() => {
    localStorage.setItem(
      "cosmicCrystalCurrentHealth",
      JSON.stringify(currentHealth)
    );
  }, [currentHealth]);

  // MONEY <3
  const [cosmicCrystalsMoney, setCosmicCrystalsMoney] = useState(() => {
    const saved = localStorage.getItem("cosmicCrystalsMoney");
    return saved !== null ? JSON.parse(saved) : 0;
  });
  useEffect(() => {
    localStorage.setItem(
      "cosmicCrystalsMoney",
      JSON.stringify(cosmicCrystalsMoney)
    );
  }, [cosmicCrystalsMoney]);


  // CLICK DAMAGE <3
  const [cosmicCrystalClickDamage, setCosmicCrystalClickDamage] = useState(() => {
    const saved = localStorage.getItem("cosmicCrystalClickDamage");
    return saved !== null ? JSON.parse(saved) : 100;
  });
  useEffect(() => {
    localStorage.setItem(
      "cosmicCrystalClickDamage",
      JSON.stringify(cosmicCrystalClickDamage)
    );
  }, [cosmicCrystalClickDamage]);


  // CLICK GOLD <3
  const [cosmicCrystalClickGold, setCosmicCrystalClickGold] = useState(() => {
    const saved = localStorage.getItem("cosmicCrystalClickGold");
    return saved !== null ? JSON.parse(saved) : 10;
  })
  useEffect(() => {
    localStorage.setItem(
      "cosmicCrystalClickGold",
      JSON.stringify(cosmicCrystalClickGold)
    );
  }, [cosmicCrystalClickGold]);


  // TOTAL CLICKS <3
  const [cosmicCrystalsTotalClicks, setCosmicCrystalsTotalClicks] = useState(() => {
    const saved = localStorage.getItem("cosmicCrystalsTotalClicks");
    return saved !== null ? JSON.parse(saved) : 0;
  });
  useEffect(() => {
    localStorage.setItem(
      "cosmicCrystalsTotalClicks",
      JSON.stringify(cosmicCrystalsTotalClicks)
    );
  }, [cosmicCrystalsTotalClicks]);


  const [cosmicCrystalsRulesOpen, setCosmicCrystalsRulesOpen] = useState(false);
  const [cosmicCrystalsSoundOn, setCosmicCrystalsSoundOn] = useState(false);
  const [allCrystalsDefeated, setAllCrystalsDefeated] = useState(false);

  const cosmicCrystalsShopRef = useRef<HTMLDivElement>(null);
  const cosmicCrystalsTechRef = useRef<HTMLDivElement>(null);
  const cosmicCrystalsGoldRef = useRef<HTMLDivElement>(null);
  const cosmicCrystalsMinersRef = useRef<HTMLDivElement>(null);
  const cosmicCrystalsDronesRef = useRef<HTMLDivElement>(null);
  const upgradeIntervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moneyRef = useRef(cosmicCrystalsMoney);
  const crystalIndexRef = useRef(currentCrystalIndex);

  const minersRef = useRef(cosmicCrystalMiners);
  const dronesRef = useRef(cosmicCrystalDrones);
  const clickDamageRef = useRef(cosmicCrystalClickDamage);
  const clickGoldRef = useRef(cosmicCrystalClickGold);

  useEffect(() => { clickDamageRef.current = cosmicCrystalClickDamage; }, [cosmicCrystalClickDamage]);
  useEffect(() => { clickGoldRef.current = cosmicCrystalClickGold; }, [cosmicCrystalClickGold]);
  useEffect(() => { minersRef.current = cosmicCrystalMiners; }, [cosmicCrystalMiners]);
  useEffect(() => { dronesRef.current = cosmicCrystalDrones; }, [cosmicCrystalDrones]);

  useEffect(() => {
    crystalIndexRef.current = currentCrystalIndex;
  }, [currentCrystalIndex]);

  const cosmicCrystalsSoundtrackRef = useRef(new Audio('images/cosmic-crystals/cosmic-crystals-soundtrack.mp3'));

  useEffect(() => {
    const audio = cosmicCrystalsSoundtrackRef.current;
    audio.loop = true;

    if (cosmicCrystalsSoundOn) {
      audio.play();
    } else {
      audio.pause();
    }
    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [cosmicCrystalsSoundOn]);

  useEffect(() => {
    moneyRef.current = cosmicCrystalsMoney;
  }, [cosmicCrystalsMoney]);

  const upgradeClickDamage = () => {
    const cost = clickDamageRef.current * 10;
    if (moneyRef.current < cost) return;
    moneyRef.current -= cost;
    setCosmicCrystalsMoney((prev: number) => prev - cost);
    setCosmicCrystalClickDamage((prev: number) => prev + 20);
  };

  const upgradeClickGold = () => {
    const cost = clickGoldRef.current * 10;
    if (moneyRef.current < cost) return;
    moneyRef.current -= cost;
    setCosmicCrystalsMoney((prev: number) => prev - cost);
    setCosmicCrystalClickGold((prev: number) => prev + 5);
  };

  const upgradeMiner = (id: number) => {
    const miner = minersRef.current.find((m: cosmicMiner) => m.id === id);
    if (!miner) return;
    const cost = miner.level * 100;
    if (moneyRef.current < cost) return;
    moneyRef.current -= cost;
    setCosmicCrystalsMoney((prev: number) => prev - cost);
    setCosmicCrystalMiners((prevMiners: cosmicMiner[]) =>
      prevMiners.map((m: cosmicMiner) =>
        m.id === id ? { ...m, level: m.level + 1 } : m
      )
    );
  };

  const upgradeDrone = (id: number) => {
    const drone = dronesRef.current.find((d: cosmicDrone) => d.id === id);
    if (!drone) return;
    const cost = drone.level * 100;
    if (moneyRef.current < cost) return;
    moneyRef.current -= cost;
    setCosmicCrystalsMoney((prev: number) => prev - cost);
    setCosmicCrystalDrones((prevDrones: cosmicDrone[]) =>
      prevDrones.map((d: cosmicDrone) =>
        d.id === id ? { ...d, level: d.level + 1 } : d
      )
    );
  };

  const dealDamage = (amount: number, index: number) => {
    setCurrentHealth((prevHealth: number) => {
      if (prevHealth <= 0) return 0;
      const newHealth = prevHealth - amount;
      if (newHealth <= 0) {
        if (index < crystals.length - 1) {
          const nextIndex = index + 1;
          setCurrentCrystalIndex(nextIndex);
          return crystals[nextIndex].maxHealth;
        } else {
          setAllCrystalsDefeated(true);
          return 0;
        }
      }
      return newHealth;
    });
  };

  const toggleCosmicCrystalMiner = (id: number) => {
    setCosmicCrystalMiners((prev: cosmicMiner[]) =>
      prev.map((miner: cosmicMiner) =>
        miner.id === id
          ? { ...miner, opened: !miner.opened }
          : { ...miner, opened: false }
      )
    );
  };

  const toggleCosmicCrystalDrones = (id: number) => {
    setCosmicCrystalDrones((prev: cosmicDrone[]) =>
      prev.map((drone: cosmicDrone) =>
        drone.id === id
          ? { ...drone, opened: !drone.opened }
          : { ...drone, opened: false }
      )
    );
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (cosmicCrystalShopOpen && cosmicCrystalsShopRef.current && !cosmicCrystalsShopRef.current.contains(target)) {
        setCosmicCrystalShopOpen(false);
      }

      if (cosmicCrystalTechOpen && cosmicCrystalsTechRef.current && !cosmicCrystalsTechRef.current.contains(target)) {
        setCosmicCrystalTechOpen(false);
      }

      if (cosmicCrystalGoldOpen && cosmicCrystalsGoldRef.current && !cosmicCrystalsGoldRef.current.contains(target)) {
        setCosmicCrystalGoldOpen(false);
      }

      if (cosmicCrystalMiners.some((m: cosmicMiner) => m.opened)) {
        if (cosmicCrystalsMinersRef.current && !cosmicCrystalsMinersRef.current.contains(target)) {
          setCosmicCrystalMiners((prev: cosmicMiner[]) => prev.map((m: cosmicMiner) => m.opened ? { ...m, opened: false } : m));
        }
      }

      if (cosmicCrystalDrones.some((d: cosmicDrone) => d.opened)) {
        if (cosmicCrystalsDronesRef.current && !cosmicCrystalsDronesRef.current.contains(target)) {
          setCosmicCrystalDrones((prev: cosmicDrone[]) => prev.map((d: cosmicDrone) => d.opened ? { ...d, opened: false } : d));
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [cosmicCrystalShopOpen, cosmicCrystalTechOpen, cosmicCrystalGoldOpen, cosmicCrystalMiners, cosmicCrystalDrones]);

  const buyMiner = (id: number) => {
    setCosmicCrystalMiners((prev: cosmicMiner[]) =>
      prev.map((miner: cosmicMiner) =>
        miner.id === id
          ? { ...miner, purchased: true }
          : miner
      )
    );
  };

  const buyDrone = (id: number) => {
    setCosmicCrystalDrones((prev: cosmicDrone[]) =>
      prev.map((drone: cosmicDrone) =>
        drone.id === id
          ? { ...drone, purchased: true }
          : drone
      )
    );
  }

  const getTotalMinerGoldPerMinute = () => {
    return cosmicCrystalMiners
      .filter((m: cosmicMiner) => m.purchased)
      .reduce((total: number, m: cosmicMiner) => total + (m.level * 600), 0);
  }

  const getGoldPerSecond = () => {
    return getTotalMinerGoldPerMinute() / 60;
  }

  const getTotalDroneDamagePerMinute = () => {
    return cosmicCrystalDrones
      .filter((d: cosmicDrone) => d.purchased)
      .reduce((total: number, d: cosmicDrone) => total + (d.level * 600), 0);
  };

  const getDamagePerSecond = () => {
    return getTotalDroneDamagePerMinute() / 60;
  };

  const buyLaserBot = () => {
    const cost = 1000;
    if (cosmicCrystalsMoney < cost) return;
    setCosmicCrystalsMoney((prev: number) => prev - cost);
    const nextDrone = cosmicCrystalDrones.find((d: cosmicDrone) => !d.purchased);
    if (nextDrone) {
      buyDrone(nextDrone.id);
    }
  }

  const buyMinerBot = () => {
    const cost = 500;
    if (cosmicCrystalsMoney < cost) return;
    setCosmicCrystalsMoney((prev: number) => prev - cost);
    const nextMiner = cosmicCrystalMiners.find((m: cosmicMiner) => !m.purchased);
    if (nextMiner) {
      buyMiner(nextMiner.id);
    }
  }

  const statsRef = useRef({ gps: 0, dps: 0 });
  useEffect(() => {
    statsRef.current = {
      gps: getGoldPerSecond(),
      dps: getDamagePerSecond()
    };
  }, [cosmicCrystalMiners, cosmicCrystalDrones]);

  useEffect(() => {
    const intervalMs = 200;
    const timer = setInterval(() => {
      const { gps, dps } = statsRef.current;
      const activeIndex = crystalIndexRef.current;
      if (gps > 0) {
        setCosmicCrystalsMoney((prev: number) => prev + (gps * (intervalMs / 1000)));
      }

      if (dps > 0) {
        dealDamage(dps * (intervalMs / 1000), activeIndex);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
    if (currentCrystalIndex === crystals.length - 1 && currentHealth <= 0) {
      setAllCrystalsDefeated(true);
    }
  }, [currentCrystalIndex, currentHealth]);

  const cosmicCrystalHandleReset = () => {
    localStorage.removeItem("cosmicCrystalMiners");
    localStorage.removeItem("cosmicCrystalDrones");
    localStorage.removeItem("currentCrystalIndex");
    localStorage.removeItem("cosmicCrystalsMoney");
    localStorage.removeItem("cosmicCrystalClickDamage");
    localStorage.removeItem("cosmicCrystalClickGold");
    localStorage.removeItem("cosmicCrystalsTotalClicks");
    localStorage.removeItem("cosmicCrystalCurrentHealth");

    setCosmicCrystalShopOpen(false);
    setCosmicCrystalTechOpen(false);
    setCosmicCrystalGoldOpen(false);
    setCosmicCrystalMiners([
      { id: 1, opened: false, level: 1, purchased: false },
      { id: 2, opened: false, level: 1, purchased: false },
      { id: 3, opened: false, level: 1, purchased: false },
      { id: 4, opened: false, level: 1, purchased: false },
      { id: 5, opened: false, level: 1, purchased: false },
      { id: 6, opened: false, level: 1, purchased: false },
    ]);
    setCosmicCrystalDrones([
      { id: 1, side: "left", opened: false, level: 1, purchased: false },
      { id: 2, side: "left", opened: false, level: 1, purchased: false },
      { id: 3, side: "right", opened: false, level: 1, purchased: false },
      { id: 4, side: "right", opened: false, level: 1, purchased: false },
    ]);
    setCurrentCrystalIndex(0);
    setCurrentHealth(crystals[0].health);
    setCosmicCrystalsMoney(0);
    setCosmicCrystalClickDamage(100);
    setCosmicCrystalClickGold(10);
    setCosmicCrystalsTotalClicks(0);
    setAllCrystalsDefeated(false);
  }

  const currentCrystal = crystals[currentCrystalIndex];


  const startHoldingUpgrade = (callback: () => void) => {
    if (upgradeIntervalRef.current) return;
    callback();
    upgradeIntervalRef.current = setTimeout(() => {
      upgradeIntervalRef.current = setInterval(() => {
        callback();
      }, 100);
    }, 1000);
  };

  const stopHoldingUpgrade = () => {
    if (upgradeIntervalRef.current) {
      clearTimeout(upgradeIntervalRef.current);
      clearInterval(upgradeIntervalRef.current);
      upgradeIntervalRef.current = null;
    }
  };

  return (
    <div className='cosmic-crystals-wrapper'>
      <img className="cosmic-crystals-logo" src='images/cosmic-crystals/cosmic-crystals-logo.png' />

      <div className="cosmic-crystal-money-container">
        <div className="cosmic-crystal-money-container-shop-button-container" ref={cosmicCrystalsShopRef}>
          <div className="cosmic-crystal-money-cotainer-shop-button" onClick={
            () => setCosmicCrystalShopOpen(!cosmicCrystalShopOpen)
          }>SHOP
          </div>
          {
            cosmicCrystalShopOpen &&
            <div className="cosmic-crystal-shop-wrapper">
              <div
                className="cosmic-crystal-shop-item"
                onMouseDown={() => startHoldingUpgrade(upgradeClickGold)}
                onMouseUp={stopHoldingUpgrade}
                onMouseLeave={stopHoldingUpgrade}
                onTouchStart={() => startHoldingUpgrade(upgradeClickGold)}
                onTouchEnd={stopHoldingUpgrade}
              >
                <img src='images/cosmic-crystals/cosmic-crystals-GPC.png' className='cosmic-crystal-shop-item-image' />
                <div className="cosmic-crystal-shop-item-info">
                  <div className="cosmic-crystal-shop-item-name">Gold PC</div>
                  <div className="cosmic-crystal-shop-item-price"><FaCoins style={{
                    color: '#FFD700',
                  }} />{cosmicCrystalClickGold * 10}</div>
                </div>
              </div>
              <div
                className="cosmic-crystal-shop-item"
                onMouseDown={() => startHoldingUpgrade(upgradeClickDamage)}
                onMouseUp={stopHoldingUpgrade}
                onMouseLeave={stopHoldingUpgrade}
                onTouchStart={() => startHoldingUpgrade(upgradeClickDamage)}
                onTouchEnd={stopHoldingUpgrade}
              >
                <img src='images/cosmic-crystals/cosmic-crystals-DPC.png' className='cosmic-crystal-shop-item-image' />
                <div className="cosmic-crystal-shop-item-info">
                  <div className="cosmic-crystal-shop-item-name">Damage PC</div>
                  <div className="cosmic-crystal-shop-item-price"><FaCoins style={{
                    color: '#FFD700',
                  }} />{cosmicCrystalClickDamage * 10}</div>
                </div>
              </div>

            </div>
          }
        </div>

        <div className="cosmic-crystal-money-wrapper" ref={cosmicCrystalsGoldRef}>
          <div onClick={
            () => setCosmicCrystalGoldOpen(!cosmicCrystalGoldOpen)
          } className="cosmic-crystals-money"><FaCoins style={{
            color: '#FFD700',
          }} />{cosmicCrystalsMoney}</div>

          {
            cosmicCrystalGoldOpen &&
            <div className="cosmic-crystal-money-items">
              <div className="cosmic-crystal-money-item">
                <img src='images/cosmic-crystals/cosmic-crystals-GPM.png' className='cosmic-crystal-money-item-image' />
                <div className="cosmic-crystal-money-item-info">
                  <div className="cosmic-crystal-money-item-name">Gold Per Minute</div>
                  <div className="cosmic-crystal-money-item-price"><FaCoins style={{
                    color: '#FFD700',
                  }} />{
                      getTotalMinerGoldPerMinute().toFixed(2)
                    }</div>
                </div>
              </div>
              <div className="cosmic-crystal-money-item-total-clicks">
                <img src='images/cosmic-crystals/cosmic-crystals-total-clicks.png' className='cosmic-crystal-money-item-image' />
                <div className="cosmic-crystal-money-item-info">
                  <div className="cosmic-crystal-money-item-name">Total Clicks</div>
                  <div className="cosmic-crystal-money-item-price">{
                    cosmicCrystalsTotalClicks
                  }</div>
                </div>
              </div>
              <div className="cosmic-crystal-money-item-total-clicks">
                <img src='images/cosmic-crystals/cosmic-crystals-DPC.png' className='cosmic-crystal-money-item-image' />
                <div className="cosmic-crystal-money-item-info">
                  <div className="cosmic-crystal-money-item-name">Damage Per Click</div>
                  <div className="cosmic-crystal-money-item-price">{
                    cosmicCrystalClickDamage
                  }</div>
                </div>
              </div>
              <div className="cosmic-crystal-money-item-total-clicks">
                <img src='images/cosmic-crystals/cosmic-crystals-GPC.png' className='cosmic-crystal-money-item-image' />
                <div className="cosmic-crystal-money-item-info">
                  <div className="cosmic-crystal-money-item-name">Gold Per Click</div>
                  <div className="cosmic-crystal-money-item-price">{
                    cosmicCrystalClickGold
                  }</div>
                </div>
              </div>
            </div>
          }
        </div>

        <div className="cosmic-crystal-money-container-tech-button-container" ref={cosmicCrystalsTechRef}>
          <div className="cosmic-crystal-money-cotainer-tech-button" onClick={
            () => setCosmicCrystalTechOpen(!cosmicCrystalTechOpen)
          }>TECH
          </div>
          {
            cosmicCrystalTechOpen &&
            <div className="cosmic-crystal-tech-wrapper">
              <div className="cosmic-crystal-shop-item" onClick={
                () => buyLaserBot()
              }>
                <img src='images/cosmic-crystals/cosmic-crystals-laser-bot.png' className='cosmic-crystal-shop-item-image' />
                <div className="cosmic-crystal-shop-item-info">
                  <div className="cosmic-crystal-shop-item-name">Laser Bot [{
                    cosmicCrystalDrones.filter((drone: cosmicDrone) => drone.purchased).length
                  }/4]</div>
                  <div className="cosmic-crystal-shop-item-price"><FaCoins style={{
                    color: '#FFD700',
                  }} />{
                      cosmicCrystalDrones.filter((drone: cosmicDrone) => !drone.purchased).length > 0
                        ? 1000
                        : "SOLD OUT"
                    }</div>
                </div>
              </div>
              <div className="cosmic-crystal-shop-item" onClick={
                () => buyMinerBot()
              }>
                <img src='images/cosmic-crystals/cosmic-crystals-auto-miner.png' className='cosmic-crystal-shop-item-image' />
                <div className="cosmic-crystal-shop-item-info">
                  <div className="cosmic-crystal-shop-item-name">Miner Bot [{
                    cosmicCrystalMiners.filter((miner: cosmicMiner) => miner.purchased).length
                  }/6]</div>
                  <div className="cosmic-crystal-shop-item-price"><FaCoins style={{
                    color: '#FFD700',
                  }} />{
                      cosmicCrystalMiners.filter((miner: cosmicMiner) => !miner.purchased).length > 0
                        ? 500
                        : "SOLD OUT"
                    }</div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>

      <div className="cosmic-crystals-middle-side">
        <div className="cosmic-crystals-crystal-container">
          <div className="cosmic-crystals-crystal-container-top-side" ref={cosmicCrystalsDronesRef}>
            <div className="cosmic-crystals-crystal-container-top-side-left">
              {cosmicCrystalDrones.filter((drone: cosmicDrone) => drone.side === "left")
                .map((drone: cosmicDrone) => (
                  <div key={drone.id} className="cosmic-crystal-drone-wrapper">

                    {drone.purchased ? (
                      <img
                        className='cosmic-crystal-drone'
                        src={drone.side === "left"
                          ? 'images/cosmic-crystals/cosmic-crystals-laser-bot-left.png'
                          : 'images/cosmic-crystals/cosmic-crystals-laser-bot-right.png'}
                        onClick={() => toggleCosmicCrystalDrones(drone.id)}
                      />
                    ) : (
                      <div className="cosmic-crystal-drone-locked">
                        LOCKED
                      </div>
                    )}

                    {drone.opened && drone.purchased && (
                      <div className="cosmic-crystal-drone-upgrade-box">
                        <div>Level: {drone.level}</div>
                        <div>Damage PM: {drone.level * 600}</div>
                        <div className="cosmic-crystals-drone-cost">(Cost: <FaCoins style={{
                          color: '#FFD700',
                        }} />{drone.level * 100})</div>
                        <button
                          className="cosmic-crystal-drone-upgrade-button"
                          onMouseDown={() => startHoldingUpgrade(() => upgradeDrone(drone.id))}
                          onMouseUp={stopHoldingUpgrade}
                          onMouseLeave={stopHoldingUpgrade}
                          onTouchStart={() => startHoldingUpgrade(() => upgradeDrone(drone.id))}
                          onTouchEnd={stopHoldingUpgrade}
                        >
                          Upgrade
                        </button>
                      </div>
                    )}
                  </div>
                ))}
            </div>
            <div className="cosmic-crystals-container-top-mid-side">
              <img
                src={currentCrystal.image}
                className="cosmic-crystals-crystal"
                onClick={() => {
                  dealDamage(cosmicCrystalClickDamage, currentCrystalIndex);
                  setCosmicCrystalsMoney((prev: number) => prev + cosmicCrystalClickGold);
                  setCosmicCrystalsTotalClicks((prev: number) => prev + 1);
                }}
              />              <div className="cosmic-crystal-health-bar">
                <div
                  className="cosmic-crystal-health-fill"
                  style={{
                    width: `${(currentHealth / currentCrystal.maxHealth) * 100}%`
                  }}
                ></div>

                <span className="cosmic-crystal-health-text">
                  {currentHealth} / {currentCrystal.maxHealth}
                </span>
              </div>

              <div className="cosmic-crystal-level">
                <span className="cosmic-crystal-level-text">Level {currentCrystal.level}</span>
              </div>
            </div>
            <div className="cosmic-crystals-crystal-container-top-side-right">
              {cosmicCrystalDrones.filter((drone: cosmicDrone) => drone.side === "right")
                .map((drone: cosmicDrone) => (
                  <div key={drone.id} className="cosmic-crystal-drone-wrapper">

                    {drone.purchased ? (
                      <img
                        className='cosmic-crystal-drone'
                        src={drone.side === "left"
                          ? 'images/cosmic-crystals/cosmic-crystals-laser-bot-left.png'
                          : 'images/cosmic-crystals/cosmic-crystals-laser-bot-right.png'}
                        onClick={() => toggleCosmicCrystalDrones(drone.id)}
                      />
                    ) : (
                      <div className="cosmic-crystal-drone-locked">
                        LOCKED
                      </div>
                    )}

                    {drone.opened && drone.purchased && (
                      <div className="cosmic-crystal-drone-upgrade-box">
                        <div>Level: {drone.level}</div>
                        <div>Damage PM: {drone.level * 10}</div>
                        <div className="cosmic-crystals-drone-cost">(Cost: <FaCoins style={{
                          color: '#FFD700',
                        }} />{drone.level * 100})</div>
                        <button
                          className="cosmic-crystal-drone-upgrade-button"
                          onMouseDown={() => startHoldingUpgrade(() => upgradeDrone(drone.id))}
                          onMouseUp={stopHoldingUpgrade}
                          onMouseLeave={stopHoldingUpgrade}
                          onTouchStart={() => startHoldingUpgrade(() => upgradeDrone(drone.id))}
                          onTouchEnd={stopHoldingUpgrade}
                        >
                          Upgrade
                        </button>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
          <div className="cosmic-crystals-crystal-container-bottom-side" ref={cosmicCrystalsMinersRef}>
            {cosmicCrystalMiners.map((miner: cosmicMiner) => (
              <div key={miner.id} className="cosmic-crystals-miner-wrapper">

                {miner.purchased ? (
                  <img
                    className='cosmic-crystals-miner'
                    src='images/cosmic-crystals/cosmic-crystals-miner.png'
                    onClick={() => toggleCosmicCrystalMiner(miner.id)}
                  />
                ) : (
                  <div className="cosmic-crystals-miner-locked">
                    LOCKED
                  </div>
                )}

                {miner.opened && miner.purchased && (
                  <div className="cosmic-crystal-miner-upgrade-box">
                    <div>Level: {miner.level}</div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                    }}>Mine: {miner.level * 600}/m</div>
                    <div className="cosmic-crystals-miner-cost">(Cost: <FaCoins style={{
                      color: '#FFD700',
                    }} />{miner.level * 100})</div>
                    <button
                      className="cosmic-crystal-miner-upgrade-button"
                      onMouseDown={() => startHoldingUpgrade(() => upgradeMiner(miner.id))}
                      onMouseUp={stopHoldingUpgrade}
                      onMouseLeave={stopHoldingUpgrade}
                      onTouchStart={() => startHoldingUpgrade(() => upgradeMiner(miner.id))}
                      onTouchEnd={stopHoldingUpgrade}
                    >
                      Upgrade
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="cosmic-crystals-soundtrack-toggle-button" onClick={
        () => setCosmicCrystalsSoundOn(prev => !prev)
      }>
        <GiSoundOn style={{
          color: cosmicCrystalsSoundOn ? '#FFD700' : '#555',
          fontSize: '24px',
        }} />
      </div>

      <div className="cosmic-crystals-rules-book-toggle-button" onClick={
        () => setCosmicCrystalsRulesOpen(prev => !prev)
      }>
        <GoLaw style={{
          color: cosmicCrystalsRulesOpen ? '#FFD700' : '#555',
          fontSize: '24px',
        }} />
      </div>

      {cosmicCrystalsRulesOpen &&
        <img src='images/cosmic-crystals/cosmic-crystals-rules-book.png' className='cosmic-crystals-rules-image' />
      }

      {allCrystalsDefeated && (
        <div className="cosmic-crystals-end-screen">
          <div className="cosmic-crystals-end-content">
            <h1 className="cosmic-crystals-end-title">
              ALL CRYSTALS DESTROYED
            </h1>
            <div className="cosmic-crystals-end-stats">
              <div>💰 Gold: {Math.floor(cosmicCrystalsMoney)}</div>
              <div>👆 Clicks: {cosmicCrystalsTotalClicks}</div>
              <div>⚡ DPS: {getDamagePerSecond().toFixed(1)}</div>
              <div>⛏️ GPS: {getGoldPerSecond().toFixed(1)}</div>
            </div>
            <button
              className="cosmic-crystals-end-button"
              onClick={cosmicCrystalHandleReset}
            >
              PLAY AGAIN
            </button>
          </div>
        </div>
      )}
    </div >
  )
}

export default CosmicCrystal;