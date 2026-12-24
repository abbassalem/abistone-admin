import Tab from "@mui/material/Tab"
import Tabs from "@mui/material/Tabs"

const  CategoryTabs = () => {
return 
   <Tabs
//   value={value}
//   onChange={handleChange}
  aria-label="keep mounted tabs example"
  sx={{ borderBottom: 1, borderColor: 'divider' }}>
    
  <Tab label="Item One"  />
  <Tab label="Item Two"  />

</Tabs>
}

export default CategoryTabs;