interface PageHeaderProps {
    title: string;
    children: React.ReactNode;
}
const PageHeader = ({ title, children }: PageHeaderProps) => {
    return (
        <div className="w-full flex items-center px-4 h-[40px] border-b border-gray-200 gap-4">
            <span>{title}</span>
            {children}
        </div>
    );
};

export default PageHeader;
