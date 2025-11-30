import { skillsData } from "@/data/portfolio";

const SkillsTicker = () => {
  // Divide skills into three lanes
  const lane1Skills = skillsData.filter((_, index) => index % 3 === 0);
  const lane2Skills = skillsData.filter((_, index) => index % 3 === 1);
  const lane3Skills = skillsData.filter((_, index) => index % 3 === 2);

  const renderSkills = (skills: typeof skillsData) => {
    const content = skills.map((skill) => (
      <span
        key={skill.name}
        className="inline-flex items-center px-4 py-2 mr-4 rounded-full text-xs sm:text-base font-semibold bg-primary/10 border border-primary/30 text-primary whitespace-nowrap hover:bg-primary/20 transition-colors"
        title={skill.name}
      >
        {skill.icon} {skill.name}
      </span>
    ));
    // Duplicate for seamless loop
    return [...content, ...content];
  };

  return (
    <div className="space-y-3 mt-8 sm:mt-12">
      <h3 className="text-lg sm:text-xl font-semibold text-primary mb-1 text-center">
        Core Technology Stack
      </h3>

      {/* Ticker Lane 1 (RTL) */}
      <div className="overflow-hidden whitespace-nowrap py-3 mask-gradient">
        <div className="inline-block animate-scroll-rtl">
          {renderSkills(lane1Skills)}
        </div>
      </div>

      {/* Ticker Lane 2 (LTR) */}
      <div className="overflow-hidden whitespace-nowrap py-3 mask-gradient">
        <div className="inline-block animate-scroll-ltr">
          {renderSkills(lane2Skills)}
        </div>
      </div>

      {/* Ticker Lane 3 (RTL, slower) */}
      <div className="overflow-hidden whitespace-nowrap py-3 mask-gradient">
        <div
          className="inline-block animate-scroll-rtl"
          style={{ animationDuration: "40s" }}
        >
          {renderSkills(lane3Skills)}
        </div>
      </div>
    </div>
  );
};

export default SkillsTicker;
