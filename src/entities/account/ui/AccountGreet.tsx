import styles from './styles/AccountGreet.module.css';
import DefaultError from "../../../shared/ui/DefaultError/DefaultError";
import { Avatar } from "../../../shared/ui/Avatar/Avatar";
import { useUserStore } from "../store/userStore";

function AccountGreet() {
	const account = useUserStore((state) => state.user);

	if (!account) {
		return <DefaultError text="Something went wrong" />
	}

    return (
			<div className={styles.greeting}>
				<div>
					<Avatar photo={account.photoUrl} alt={account.firstName} />
				</div>
				<div className={styles.textContainer}>
					<p className={styles.title}>
						<span className={styles.accent}>Hey,</span> {account.firstName} 👋
					</p>

					<p className={styles.subtitle}>Время для твоего стиля</p>
				</div>

			</div>
		)
}

export default AccountGreet;
