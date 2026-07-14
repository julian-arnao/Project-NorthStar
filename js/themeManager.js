function setTheme(chapter){

    const body = document.body;

    body.classList.remove(
        "theme-intro",
        "theme-chapter1",
        "theme-chapter2",
        "theme-chapter3",
        "theme-chapter4",
        "theme-chapter5"
    );

    body.classList.add(chapter);

}