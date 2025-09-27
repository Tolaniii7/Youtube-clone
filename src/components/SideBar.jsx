import { Stack } from "@mui/material";
import { categories } from "../utils/constants";

// const selectedCategory = 'New';


const SideBar = ({selectedCategory, setSelectedCategory}) => (

    <Stack 
        direction= 'row'
        sx={{
            overflowY: 'auto',
            height: {sx: 'auto', md: '95%'},
            flexDirection: {md: 'column'},
            }}
    >
        {categories.map((category)=>(
            <button 
                className ="category-btn text-white"
                onClick={()=> setSelectedCategory(category.name)}
                key={category.name}
                style={{background: category.name === selectedCategory && '#FC1503'}}

            >
                <span className={`${category.name === selectedCategory ? 'text-white' : 'text-red-600'}  max-sm:text-sm mr-[5px]`}>{category.icon}</span>
                <span className={`${category.name === selectedCategory ? 'opacity-100' : 'opacity-50'} max-sm:text-sm `}>{category.name}</span>
            </button>
        ))}
    </Stack>
  )


export default SideBar
