import styles from './StylingLayouts/NavBarSectionStyle.module.css'

function NavBarSection(){
    return (
        <header>
            <nav className={styles.navContent}>
                <ul className={styles.ulContent}>
                    <li><a href="###" className={styles.NavigationContent}>Home</a></li>
                    <li><a href="###" className={styles.NavigationContent}>Excursion in Morocco</a></li>
                    <li><a href="###" className={styles.NavigationContent}>Tours in Morocco</a></li>
                    <li><a href="###" className={styles.NavigationContent}>Agafay Desert</a></li>
                </ul>
            </nav>
            {/* <div className={styles.navLine}></div> */}
        </header>

    )
}
export default NavBarSection;