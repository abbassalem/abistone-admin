import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import getAllCategories from "../redux/thunks/getCategoryThunk";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

const StyledTabs = styled((props) => (
  <Tabs
    {...props}
    slotProps={{
      indicator: { children: <span className="MuiTabs-indicatorSpan" /> },
    }}
  />
))({
  '& .MuiTabs-indicator': {
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  '& .MuiTabs-indicatorSpan': {
    maxWidth: 40,
    width: '100%',
    backgroundColor: '#15030e',
  },
});

const StyledTab = styled((props) => <Tab disableRipple {...props} />)(
  ({ theme }) => ({
    textTransform: 'none',
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.pxToRem(15),
    marginRight: theme.spacing(1),
    color: 'rgba(50, 105, 151, 0.7)',
    // color: 'rgba(255, 255, 255, 0.7)',
    '&.Mui-selected': {
      color: '#231d1d',
    },
    '&.Mui-focusVisible': {
      backgroundColor: 'rgba(218, 217, 228, 0.32)',
    },
  }),
);


const  CategoryTabs = () => {

  const [value, setValue] = useState('Adam');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const dispatch = useDispatch();
  const cats = useSelector(state => state.categoryReducer.data);
  
  console.log('cats =>');
  console.dir(cats)

  useEffect( () =>{
    dispatch(getAllCategories());
  },[])

return( 
  <Box sx={{ width: '100%', radius:2 }}>
      {/* <Box sx={{ bgcolor: '#a1abab' }}> */}
      <Box sx={{ bgcolor: ' #e8e8e8' }}>
      {/* <Box sx={{ bgcolor: '#c6cfcf' }}> */}
        <StyledTabs
          value={value}
          onChange={handleChange}
          aria-label=""
        >

  {cats.map(cat => 
      (   
        <StyledTab label={cat.name} value={cat.name} >
            
             <h1>new concept formula imp...</h1>
          </StyledTab>
          
      )
  )}  

      </StyledTabs>
        <Box sx={{ p: 0}} />
      </Box>
    </Box>
)
}
export default CategoryTabs;