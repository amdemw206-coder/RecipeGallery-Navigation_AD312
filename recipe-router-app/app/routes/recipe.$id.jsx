import { useParams, Link } from 'react-router';
// Import the images array directly from your gallery file
import { images } from './gallery'; 

export default function RecipeDetail() {
    // 1. Get the dynamic id from the URL
    const { id } = useParams();

    // 2. Find the recipe that matches the ID (Note: id from useParams is a string, recipe.id is a number)
    const recipe = images.find(item => item.id === Number(id));

    // Handle case where recipe isn't found just in case
    if (!recipe) {
        return <p>Recipe not found!</p>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>{recipe.description}</h1>
            <img 
                src={recipe.url} 
                alt={recipe.description} 
                style={{ maxWidth: '400px', display: 'block', marginBottom: '15px' }} 
            />
            
            <h3>Cooking Instructions</h3>
            <p>Placeholder: Mix ingredients, cook thoroughly, and enjoy your meal!</p>
            
            <hr />
            {/* 3. Link back to the main gallery page */}
            <Link to="/gallery">← Back to Gallery</Link>
        </div>
    );
}