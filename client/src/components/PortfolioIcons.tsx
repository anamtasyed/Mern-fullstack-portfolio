import {
   Code2,
   BrainCircuit,
   Laptop,
   Database
}  from "lucide-react";

const PortfolioIcons = () => {
    return (
        <div className="portfolio-icons">
           <div className="portfolio-icon">
              <Code2 />
              <span>Software Development</span>
            </div>
            <div className="portfolio-icon">
              <BrainCircuit />
              <span>Artificial Intelligence</span>
            </div>
            <div className="portfolio-icon">
              <Laptop />
              <span>Web Development</span>
            </div>
            <div className="portfolio-icon">
              <Database/>
              <span>Database & SQL</span>
            </div>
        </div>
    );
};
export default PortfolioIcons;