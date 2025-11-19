import "./style.css";

const Header = () => {
    return (
        <header className="header">
            <div className="header__wrapper">
                <h1 className="header__title">
                    <strong>
                        <em>Кравченко Сергей</em>
                    </strong>
                    <br />
                    Стремлюсь начать карьеру в веб-разработке в качестве
                    младшего специалиста, так как давно увлечен созданием
                    веб-приложений и успешно прошел обучение на курсах на
                    позицию JavaScript Junior программиста (Full-Stack).
                </h1>
                <div className="header__text">
                    <p>
                        Обладаю высоким уровнем самоорганизации, быстро обучаюсь
                        и нацелен на развитие в сфере Frontend разработки.
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Header;
