import { Link } from 'react-router';



export const images = [
    {id: 1, url: "https://i.imgur.com/DKrxPv1.jpeg", description: "Spaghetti Carbonara" }, 
    {id: 2, url: "https://i.imgur.com/RZ6kvdI.jpeg", description: "Scrambled Eggs"}, 
    {id: 3, url: "https://i.imgur.com/jx8JBcN.jpeg", description: "French Toast"}
];

export default function Gallery(){
    return (
        <div>
            <h1>Recipe Gallery</h1>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {images.map((recipe) => (
                    <div key={recipe.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
                        {/* Wrapping the recipe thumbnail in a Link pointing to its dynamic ID */}
                        <Link to={`/recipe/${recipe.id}`}>
                            <img 
                                src={recipe.url} 
                                alt={recipe.description} 
                                style={{ width: '150px', height: '150px', objectFit: 'cover' }} 
                            />
                            <p>{recipe.description}</p>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}