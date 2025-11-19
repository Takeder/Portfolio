import "./style.css";

const BtnProjectLink = ({ link }) => {
    return (
        <a href={link} target="_blank" rel="noreferrer" className="btn-outline">
            Проект
        </a>
    );
};

export default BtnProjectLink;
