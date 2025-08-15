import { useState } from "react";
import Button from "../Button";
import styles from "./Form.module.css";
import { FormGroup } from "./FormGroup/FormGroup";

export default function Form() {
    const [isLoading, setIsLoading] = useState(false);

    const handleButtonClick = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 2000);
    };
    return (
        <form action="" className={`${styles.form} framePrimary`}>
            <FormGroup id="name" label="Имя персонажа" placeholder="Введите имя персонажа" />
            <FormGroup id="email" label="E-mail" placeholder="Введите свой E-mail" type="email" />
            <FormGroup id="password" label="Пароль" placeholder="Введите свой пароль" type="password" />
            <FormGroup
                id="confirm-password"
                label="Подтвердить пароль"
                placeholder="Подтвердить пароль"
                type="password"
            />
            <Button text="Сохранить" loading={isLoading} onClick={handleButtonClick} />
        </form>
    );
}
