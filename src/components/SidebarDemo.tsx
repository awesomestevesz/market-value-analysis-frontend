import { useState } from "react";
import svgPaths from "../imports/svg-svkvdgwod6";
import { IndustryTree } from "./IndustryTree";
import {
  Search,
  Task,
  OverflowMenuHorizontal,
  CheckmarkOutline,
  Time,
  AddLarge,
  View,
  Analytics,
  Settings,
  User,
  ChevronDown,
  Notification,
  ChartBar,
  ChevronLeft,
} from "@carbon/icons-react";

// Softer spring animation curve
const softSpringEasing = "cubic-bezier(0.25, 1.1, 0.4, 1)";

function InterfacesLogo1() {
  return (
    <div
      className="aspect-[24/24] basis-0 grow min-h-px min-w-px overflow-clip relative shrink-0"
      data-name="Interfaces Logo"
    >
      <div
        className="absolute aspect-[24/16] left-0 right-0 top-1/2 translate-y-[-50%]"
        data-name="Union"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          role="presentation"
          viewBox="0 0 24 16"
        >
          <g id="Union">
            <path
              d={svgPaths.p36880f80}
              fill="var(--fill-0, #FAFAFA)"
              style={{
                fill: "color(display-p3 0.9804 0.9804 0.9804)",
                fillOpacity: "1",
              }}
            />
            <path
              d={svgPaths.p355df480}
              fill="var(--fill-0, #FAFAFA)"
              style={{
                fill: "color(display-p3 0.9804 0.9804 0.9804)",
                fillOpacity: "1",
              }}
            />
            <path
              d={svgPaths.pfa0d600}
              fill="var(--fill-0, #FAFAFA)"
              style={{
                fill: "color(display-p3 0.9804 0.9804 0.9804)",
                fillOpacity: "1",
              }}
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div
      className="bg-[#000000] relative rounded-[999px] shrink-0 size-8"
      data-name="Avatar"
    >
      <div className="box-border content-stretch flex flex-row items-center justify-center overflow-clip p-0 relative size-8">
        <User size={16} className="text-neutral-50" />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-neutral-800 border-solid inset-0 pointer-events-none rounded-[999px]"
      />
    </div>
  );
}

function SearchContainer({
  isCollapsed = false,
}: {
  isCollapsed?: boolean;
}) {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div
      className={`relative shrink-0 transition-all duration-500 ${
        isCollapsed ? "w-full flex justify-center" : "w-full"
      }`}
      style={{ transitionTimingFunction: softSpringEasing }}
      data-name="Search Container"
    >
      <div
        className={`bg-[#000000] h-10 relative rounded-lg flex items-center transition-all duration-500 ${
          isCollapsed
            ? "w-10 min-w-10 justify-center"
            : "w-full"
        }`}
        style={{ transitionTimingFunction: softSpringEasing }}
      >
        <div
          className={`flex items-center justify-center shrink-0 transition-all duration-500 ${
            isCollapsed ? "p-1" : "px-1"
          }`}
          style={{ transitionTimingFunction: softSpringEasing }}
        >
          <div className="size-8 flex items-center justify-center">
            <Search size={16} className="text-neutral-50" />
          </div>
        </div>
        <div
          className={`flex-1 min-h-px min-w-px relative transition-opacity duration-500 overflow-hidden ${
            isCollapsed ? "opacity-0 w-0" : "opacity-100"
          }`}
          style={{ transitionTimingFunction: softSpringEasing }}
        >
          <div className="flex flex-col justify-center relative size-full">
            <div className="box-border content-stretch flex flex-col gap-2 items-start justify-center pl-0 pr-2 py-1 relative w-full">
              <input
                type="text"
                placeholder="搜索..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full bg-transparent border-none outline-none font-['Lexend:Regular',_sans-serif] font-normal text-[14px] text-neutral-50 placeholder:text-neutral-400 leading-[20px]"
                tabIndex={isCollapsed ? -1 : 0}
              />
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute border border-neutral-800 border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
    </div>
  );
}

interface MenuItem {
  icon: React.ReactNode;
  label: string;
  hasDropdown?: boolean;
  isActive?: boolean;
  children?: MenuItem[];
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

interface SidebarContent {
  title: string;
  sections: MenuSection[];
}

function MenuItem({
  item,
  isExpanded,
  onToggle,
  onItemClick,
  isCollapsed,
}: {
  item: MenuItem;
  isExpanded?: boolean;
  onToggle?: () => void;
  onItemClick?: () => void;
  isCollapsed?: boolean;
}) {
  const handleClick = () => {
    if (item.hasDropdown && onToggle) {
      onToggle();
    } else if (onItemClick) {
      onItemClick();
    }
  };

  return (
    <div
      className={`relative shrink-0 transition-all duration-500 ${
        isCollapsed ? "w-full flex justify-center" : "w-full"
      }`}
      style={{ transitionTimingFunction: softSpringEasing }}
    >
      <div
        className={`select-none rounded-lg cursor-pointer transition-all duration-500 flex items-center relative my-0.5 ${
          item.isActive
            ? "bg-neutral-900"
            : "hover:bg-neutral-900"
        } ${
          isCollapsed
            ? "w-10 min-w-10 h-10 justify-center p-4"
            : "w-full h-10 px-4 py-2"
        }`}
        style={{ transitionTimingFunction: softSpringEasing }}
        onClick={handleClick}
        title={isCollapsed ? item.label : undefined}
      >
        <div className="flex items-center justify-center shrink-0">
          {item.icon}
        </div>
        <div
          className={`flex-1 min-h-px min-w-px relative transition-opacity duration-500 overflow-hidden ${
            isCollapsed ? "opacity-0 w-0" : "opacity-100 ml-3"
          }`}
          style={{ transitionTimingFunction: softSpringEasing }}
        >
          <div className="flex flex-col justify-center relative size-full">
            <div className="font-['Lexend:Regular',_sans-serif] font-normal text-[14px] text-neutral-50 leading-[20px] truncate">
              {item.label}
            </div>
          </div>
        </div>
        {item.hasDropdown && (
          <div
            className={`flex items-center justify-center shrink-0 transition-opacity duration-500 ${
              isCollapsed ? "opacity-0 w-0" : "opacity-100 ml-2"
            }`}
            style={{
              transitionTimingFunction: softSpringEasing,
            }}
          >
            <ChevronDown
              size={16}
              className={`text-neutral-50 transition-transform duration-500`}
              style={{
                transitionTimingFunction: softSpringEasing,
                transform: isExpanded
                  ? "rotate(180deg)"
                  : "rotate(0deg)",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function SubMenuItem({
  item,
  onItemClick,
}: {
  item: MenuItem;
  onItemClick?: () => void;
}) {
  return (
    <div className="select-none w-full pl-9 pr-1 py-[1px]">
      <div
        className="h-10 w-full rounded-lg cursor-pointer transition-colors hover:bg-neutral-900 flex items-center px-3 py-1"
        onClick={onItemClick}
      >
        <div className="flex-1 min-w-0">
          <div className="font-['Lexend:Regular',_sans-serif] font-normal text-[14px] text-neutral-300 leading-[18px] truncate">
            {item.label}
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuSection({
  section,
  expandedItems,
  onToggleExpanded,
  isCollapsed,
  activePage,
  onPageChange,
  activeSection,
}: {
  section: MenuSection;
  expandedItems: Set<string>;
  onToggleExpanded: (itemKey: string) => void;
  isCollapsed?: boolean;
  activePage?: string;
  onPageChange?: (page: string) => void;
  activeSection?: string;
}) {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-stretch p-0 relative shrink-0 w-full">
      <div
        className={`relative shrink-0 w-full transition-all duration-500 overflow-hidden ${
          isCollapsed ? "h-0 opacity-0" : "h-10 opacity-100"
        }`}
        style={{ transitionTimingFunction: softSpringEasing }}
      >
        <div className="flex flex-col justify-center relative size-full">
          <div className="box-border content-stretch flex flex-col h-10 items-start justify-center p-[16px] relative w-full">
            <div className="font-['Lexend:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[14px] text-left text-neutral-400 text-nowrap">
              <p className="block leading-[20px] whitespace-pre">
                {section.title}
              </p>
            </div>
          </div>
        </div>
      </div>
      {section.items.map((item, index) => {
        const itemKey = `${section.title}-${index}`;
        const isExpanded = expandedItems.has(itemKey);
        return (
          <div
            key={itemKey}
            className="w-full flex flex-col content-stretch"
          >
            <MenuItem
              item={item}
              isExpanded={isExpanded}
              onToggle={() => onToggleExpanded(itemKey)}
              onItemClick={() => {
                // 处理MV菜单的第一个项目（行业结构图）点击
                if (activeSection === "mv" && index === 0 && onPageChange) {
                  // 点击"行业结构图"菜单项时，先显示列表页面
                  onPageChange("");
                } else {
                  console.log(`Clicked ${item.label}`);
                }
              }}
              isCollapsed={isCollapsed}
            />
            {isExpanded && item.children && !isCollapsed && (
              <div className="flex flex-col gap-1 mb-2">
                {item.children.map((child, childIndex) => (
                  <SubMenuItem
                    key={`${itemKey}-${childIndex}`}
                    item={child}
                    onItemClick={() =>
                      console.log(`Clicked ${child.label}`)
                    }
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function getSidebarContent(
  activeSection: string,
  activePage?: string,
): SidebarContent {
  const contentMap: Record<string, SidebarContent> = {
    mv: {
      title: "MV",
      sections: [
        {
          title: "主要视图",
          items: [
            {
              icon: (
                <View size={16} className="text-neutral-50" />
              ),
              label: "行业结构图",
              isActive: activePage === "industry-tree",
            },
            {
              icon: (
                <ChartBar
                  size={16}
                  className="text-neutral-50"
                />
              ),
              label: "业务分析",
            },
            {
              icon: (
                <Analytics
                  size={16}
                  className="text-neutral-50"
                />
              ),
              label: "趋势报告",
            },
          ],
        },
      ],
    },
    ta: {
      title: "TA",
      sections: [
        {
          title: "任务管理",
          items: [
            {
              icon: (
                <AddLarge
                  size={16}
                  className="text-neutral-50"
                />
              ),
              label: "新建任务",
            },
            {
              icon: (
                <Time size={16} className="text-neutral-50" />
              ),
              label: "今日待办",
              hasDropdown: true,
              children: [
                { label: "审核设计稿" },
                { label: "更新文档" },
                { label: "测试新功能" },
              ],
            },
            {
              icon: (
                <CheckmarkOutline
                  size={16}
                  className="text-neutral-50"
                />
              ),
              label: "已完成",
            },
          ],
        },
      ],
    },
    more: {
      title: "更多",
      sections: [
        {
          title: "其他功能",
          items: [
            {
              icon: (
                <Settings
                  size={16}
                  className="text-neutral-50"
                />
              ),
              label: "设置",
            },
            {
              icon: (
                <User size={16} className="text-neutral-50" />
              ),
              label: "个人资料",
            },
            {
              icon: (
                <Notification
                  size={16}
                  className="text-neutral-50"
                />
              ),
              label: "通知中心",
            },
          ],
        },
      ],
    },
  };

  return contentMap[activeSection] || contentMap.mv;
}

// 更新contentMap以支持动态activePage
function getSidebarContentWithPage(
  activeSection: string,
  activePage?: string,
): SidebarContent {
  const baseContent = getSidebarContent(activeSection, activePage);
  
  // 如果activeSection是mv，更新第一个项目的isActive状态
  if (activeSection === "mv" && baseContent.sections[0]?.items[0]) {
    baseContent.sections[0].items[0].isActive = activePage === "industry-tree";
  }
  
  return baseContent;
}

function IconNavButton({
  children,
  isActive = false,
  onClick,
}: {
  children: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      className={`box-border content-stretch flex flex-row items-center justify-center overflow-clip p-0 relative rounded-lg shrink-0 size-10 min-w-10 cursor-pointer transition-colors duration-500
        ${
          isActive
            ? "bg-neutral-800 text-neutral-50"
            : "hover:bg-neutral-900 text-neutral-400 hover:text-neutral-300"
        }`}
      style={{ transitionTimingFunction: softSpringEasing }}
      data-name="Icon Nav Button"
      onClick={onClick}
    >
      {children}
    </div>
  );
}

function IconNavigation({
  activeSection,
  onSectionChange,
}: {
  activeSection: string;
  onSectionChange: (section: string) => void;
}) {
  const navItems = [
    {
      id: "mv",
      icon: <View size={16} />,
      label: "MV",
    },
    { id: "ta", icon: <Task size={16} />, label: "TA" },
    {
      id: "more",
      icon: <OverflowMenuHorizontal size={16} />,
      label: "更多",
    },
  ];

  return (
    <div
      className="bg-[#000000] box-border content-stretch flex flex-col gap-2 h-screen items-center justify-start overflow-clip p-4 relative shrink-0 w-16 border-r border-neutral-800"
      data-name="Icon Navigation"
    >
      {/* Logo */}
      <div className="mb-2 size-10 flex items-center justify-center">
        <div className="size-7">
          <InterfacesLogo1 />
        </div>
      </div>

      {/* Navigation Icons */}
      <div className="flex flex-col gap-2 w-full items-center">
        {navItems.map((item) => (
          <IconNavButton
            key={item.id}
            isActive={activeSection === item.id}
            onClick={() => onSectionChange(item.id)}
          >
            {item.icon}
          </IconNavButton>
        ))}
      </div>

      {/* Bottom section */}
      <div className="flex-1" />
      <div className="flex flex-col gap-2 w-full items-center">
        <div className="size-8">
          <Avatar />
        </div>
      </div>
    </div>
  );
}

function SectionTitle({
  title,
  onToggleCollapse,
  isCollapsed,
}: {
  title: string;
  onToggleCollapse: () => void;
  isCollapsed: boolean;
}) {
  if (isCollapsed) {
    return (
      <div
        className="relative shrink-0 w-full flex justify-center transition-all duration-500"
        style={{ transitionTimingFunction: softSpringEasing }}
        data-name="Section Title Collapsed"
      >
        <button
          onClick={onToggleCollapse}
          className="box-border content-stretch flex flex-row items-center justify-center overflow-clip p-0 relative rounded-lg shrink-0 cursor-pointer transition-all duration-500 hover:bg-neutral-900 text-neutral-400 hover:text-neutral-300 size-10 min-w-10"
          style={{ transitionTimingFunction: softSpringEasing }}
        >
          <ChevronLeft
            size={16}
            className="transition-transform duration-500"
            style={{
              transitionTimingFunction: softSpringEasing,
              transform: "rotate(180deg)",
            }}
          />
        </button>
      </div>
    );
  }

  return (
    <div
      className="relative shrink-0 w-full overflow-hidden transition-all duration-500"
      style={{ transitionTimingFunction: softSpringEasing }}
      data-name="Section Title"
    >
      <div className="flex flex-row items-center justify-between relative size-full">
        <div
          className="box-border content-stretch flex flex-row items-center justify-start relative h-10 overflow-hidden transition-opacity opacity-100 duration-500"
          style={{ transitionTimingFunction: softSpringEasing }}
        >
          <div className="box-border content-stretch flex flex-col gap-2 items-start justify-center px-2 py-1 relative shrink-0">
            <div className="font-['Lexend:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[18px] text-left text-neutral-50 text-nowrap">
              <p className="block leading-[27px] whitespace-pre">
                {title}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center pr-1">
          <button
            onClick={onToggleCollapse}
            className="box-border content-stretch flex flex-row items-center justify-center overflow-clip p-0 relative rounded-lg shrink-0 cursor-pointer transition-all duration-500 hover:bg-neutral-900 text-neutral-400 hover:text-neutral-300 size-10 min-w-10"
            style={{
              transitionTimingFunction: softSpringEasing,
            }}
          >
            <ChevronLeft
              size={16}
              className="transition-transform duration-500"
              style={{
                transitionTimingFunction: softSpringEasing,
              }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailSidebar({
  activeSection,
  activePage,
  onPageChange,
}: {
  activeSection: string;
  activePage?: string;
  onPageChange?: (page: string) => void;
}) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [isCollapsed, setIsCollapsed] = useState(false);
  const content = getSidebarContentWithPage(activeSection, activePage);

  const toggleExpanded = (itemKey: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemKey)) {
      newExpanded.delete(itemKey);
    } else {
      newExpanded.add(itemKey);
    }
    setExpandedItems(newExpanded);
  };

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div
      className={`bg-[#000000] box-border content-stretch flex flex-col gap-4 h-screen items-start justify-start overflow-visible p-4 relative shrink-0 transition-all duration-500 ${
        isCollapsed
          ? "w-16 min-w-16 !px-0 justify-center"
          : "w-80"
      }`}
      style={{ transitionTimingFunction: softSpringEasing }}
      data-name="Detail Sidebar"
    >
      <SectionTitle
        title={content.title}
        onToggleCollapse={toggleCollapse}
        isCollapsed={isCollapsed}
      />
      <SearchContainer isCollapsed={isCollapsed} />

      <div
        className={`basis-0 box-border content-stretch flex flex-col grow min-h-px min-w-10 p-0 relative shrink-0 w-full overflow-y-auto transition-all duration-500 ${
          isCollapsed
            ? "gap-2 items-center justify-start"
            : "gap-4 items-start justify-start"
        }`}
        style={{ transitionTimingFunction: softSpringEasing }}
      >
        {content.sections.map((section, index) => (
          <MenuSection
            key={`${activeSection}-${index}`}
            section={section}
            expandedItems={expandedItems}
            onToggleExpanded={toggleExpanded}
            isCollapsed={isCollapsed}
            activePage={activePage}
            onPageChange={onPageChange}
            activeSection={activeSection}
          />
        ))}
      </div>
    </div>
  );
}

function MVPageList({
  onSelectPage,
  activePage,
}: {
  onSelectPage: (page: string) => void;
  activePage?: string;
}) {
  const pageItems = [
    {
      id: "industry-tree",
      title: "行业结构图",
      description: "查看Wind行业层级结构及统计数据",
      icon: <View size={20} className="text-neutral-50" />,
    },
    {
      id: "market-overview",
      title: "市场概览",
      description: "查看整体市场数据和趋势分析",
      icon: <ChartBar size={20} className="text-neutral-50" />,
    },
    {
      id: "industry-analysis",
      title: "行业分析",
      description: "深度分析各行业的市场表现",
      icon: <Analytics size={20} className="text-neutral-50" />,
    },
    {
      id: "stock-ranking",
      title: "股票排名",
      description: "查看股票市值排名及增长率",
      icon: <Task size={20} className="text-neutral-50" />,
    },
    {
      id: "portfolio-tracking",
      title: "投资组合",
      description: "管理和跟踪您的投资组合",
      icon: <CheckmarkOutline size={20} className="text-neutral-50" />,
    },
  ];

  return (
    <div className="flex-1 bg-[#0a0a0a] h-screen p-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-[18px] font-semibold text-neutral-50 mb-2 leading-[27px]">
            MV - 主要视图
          </h1>
          <p className="text-[14px] text-neutral-400 leading-[20px]">
            选择一个视图开始查看数据和分析
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pageItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectPage(item.id)}
              className={`
                bg-[#000000] rounded-lg p-6 border cursor-pointer
                transition-all duration-500
                ${
                  activePage === item.id
                    ? "border-neutral-800 bg-neutral-900"
                    : "border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900"
                }
              `}
              style={{ transitionTimingFunction: "cubic-bezier(0.25, 1.1, 0.4, 1)" }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-neutral-900 rounded-lg p-3 border border-neutral-800 shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-semibold text-neutral-50 mb-1 leading-[20px] truncate">
                    {item.title}
                  </h3>
                  <p className="text-[12px] text-neutral-400 leading-[18px] line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end">
                <ChevronLeft
                  size={16}
                  className="text-neutral-400 rotate-180"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContentArea({
  activePage,
  onSelectPage,
}: {
  activePage?: string;
  onSelectPage?: (page: string) => void;
}) {
  return (
    <div className="flex-1 bg-[#0a0a0a] h-screen overflow-hidden flex flex-col">
      {activePage === "industry-tree" ? (
        <div className="flex-1 w-full overflow-auto">
          <IndustryTree />
        </div>
      ) : activePage === "" ? (
        <MVPageList
          onSelectPage={(page) => {
            if (onSelectPage) {
              onSelectPage(page);
            }
          }}
          activePage={activePage}
        />
      ) : (
        <div className="flex-1 bg-[#0a0a0a] h-screen p-8 overflow-y-auto">
          <div className="w-full max-w-5xl mx-auto">
            <div className="mb-8">
              <h1 className="text-[18px] font-semibold text-neutral-50 mb-2 leading-[27px]">
                {activePage === "market-overview" && "市场概览"}
                {activePage === "industry-analysis" && "行业分析"}
                {activePage === "stock-ranking" && "股票排名"}
                {activePage === "portfolio-tracking" && "投资组合"}
              </h1>
              <p className="text-[14px] text-neutral-400 leading-[20px]">
                此功能正在开发中
              </p>
            </div>
            <div className="bg-[#000000] rounded-lg p-8 border border-neutral-800">
              <p className="text-[14px] text-neutral-400 text-center">
                内容即将推出
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TwoLevelSidebar() {
  const [activeSection, setActiveSection] = useState("mv");
  const [activePage, setActivePage] = useState<string>(""); // 初始为空，显示列表

  return (
    <div className="flex flex-row h-screen">
      <IconNavigation
        activeSection={activeSection}
        onSectionChange={(section) => {
          setActiveSection(section);
          // 切换到MV时，显示列表页面
          if (section === "mv") {
            setActivePage("");
          }
        }}
      />
      <DetailSidebar 
        activeSection={activeSection}
        activePage={activePage}
        onPageChange={setActivePage}
      />
      <ContentArea 
        activePage={activePage} 
        onSelectPage={setActivePage}
      />
    </div>
  );
}

export function Frame760() {
  return (
    <div className="bg-[#1a1a1a] w-full min-h-screen">
      <TwoLevelSidebar />
    </div>
  );
}