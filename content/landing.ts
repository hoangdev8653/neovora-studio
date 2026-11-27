import { Bot, Code2, Megaphone, Workflow } from "lucide-react";

export const navigation = [
  { label: "Giải pháp", href: "#giai-phap" },
  { label: "Dự án", href: "#du-an" },
  { label: "Quy trình", href: "#quy-trinh" },
  { label: "Về chúng tôi", href: "#ve-chung-toi" },
];

export const solutions = [
  {
    title: "Website & Landing Page",
    description: "Trang web chuyển đổi, landing campaign, portal và dashboard được thiết kế theo hành trình khách hàng.",
    icon: Code2,
    index: "01",
  },
  {
    title: "Social Publishing Hub",
    description: "Một nơi để chuẩn bị nội dung, duyệt lịch và vận hành các kênh đã kết nối của đội ngũ.",
    icon: Megaphone,
    index: "02",
  },
  {
    title: "Business Automation",
    description: "Kết nối lead, CRM, lịch, bảng tính, thông báo và báo cáo thành một quy trình rõ ràng.",
    icon: Workflow,
    index: "03",
  },
  {
    title: "Custom AI Systems",
    description: "Trợ lý tri thức, lọc lead, đặt lịch và công cụ nội bộ được xây quanh dữ liệu của doanh nghiệp.",
    icon: Bot,
    index: "04",
  },
];

export const processSteps = [
  ["01", "Khám phá", "Làm rõ điểm nghẽn, mục tiêu và dữ liệu đang có."],
  ["02", "Thiết kế giải pháp", "Chuyển vấn đề thành luồng vận hành có thể kiểm chứng."],
  ["03", "Xây dựng & tích hợp", "Triển khai theo từng chặng nhỏ, có môi trường thử nghiệm."],
  ["04", "Đo lường & tối ưu", "Theo dõi việc sử dụng thực tế rồi cải tiến cùng đội ngũ."],
] as const;
