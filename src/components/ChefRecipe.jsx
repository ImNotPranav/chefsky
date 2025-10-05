import ReactMarkdown from "react-markdown"
export default function ChefRecipe(props) {
    return (
        <section className="suggested-recipe-container">
            <h2>ChefSky says...</h2>
            <ReactMarkdown>
                {props.recipe}
            </ReactMarkdown>
        </section>
    )
}