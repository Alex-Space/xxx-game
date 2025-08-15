import styles from "./Icon.module.css"

export default function Icon({name}: { name: string }) {
	return (
		<svg className={styles.icon}>
			<use href={`#icon-${name}`} />
		</svg>
	)
}