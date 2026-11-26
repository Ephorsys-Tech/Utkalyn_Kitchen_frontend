
import { useState } from "react";

import MenuHero from "../../components/menu/MenuHero";
import MenuFilterSection from "../../components/menu/MenuFilterSection";
import MenuGrid from "../../components/menu/MenuGrid";

const Menu = () => {
  const [search, setSearch] = useState("");
  const [plan, setPlan] = useState("veg");
  const [selectedDay, setSelectedDay] = useState("Sunday");

  return (
    <>
      <MenuHero
        search={search}
        setSearch={setSearch}
      />

      <section
        id="complete-menu"
        className="bg-[#FAF7F0] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 xl:px-20"
      >
        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">

          {/* Filters */}
          <MenuFilterSection
            plan={plan}
            setPlan={setPlan}
            selectedDay={selectedDay}
            setSelectedDay={setSelectedDay}
          />

          {/* Menu Grid */}
          <MenuGrid
            plan={plan}
            selectedDay={selectedDay}
            search={search}
          />

        </div>
      </section>
    </>
  );
};

export default Menu;
