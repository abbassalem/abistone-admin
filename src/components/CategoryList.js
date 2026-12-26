import * as React from "react";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import DataSetIcon from "@mui/icons-material/Dataset";

import { visuallyHidden } from "@mui/utils";
import Button from "@mui/material/Button";
import EditCategory from "./EditCategory";
import { useDispatch, useSelector } from "react-redux";
import getAllCategories from "../redux/thunks/getCategoryThunk";
import Badge from "@mui/material/Badge";
import {useNavigate} from 'react-router-dom';
import { DataGrid } from '@mui/x-data-grid';


const CategoryList = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showComponent, setShowComponent] = React.useState({
    add: false,
    edit: false,
    delete: false,
  });

  const onCloseAction = (action) => {
    switch(action) {
        case 'edit': setShowComponent({...showComponent, edit: false});break;
        case 'add':  setShowComponent({...showComponent, add: false}); break;
        case 'delete': setShowComponent({...showComponent, delete: false}); break   
    }
  }

   const [selectedRow, setSelectedRow] = React.useState({
    id: 0,
    name: "",
    description: "",
  });

const columns = [
  {
    field: "id",
    headerName: "ID",
    type: 'string',
    width: 300,
    editable: false,
  },
  {
    field: "name",
    headerName: "Name",
    type: false,
    width: 500,
    editable: false,
  },
  {
    field: "description",
    headerName: "Description",
    type: false,
    width: 700,
    editable: false,
  },

 {
    field: "edit",
    headerName: "Edit",
    sortable: false,

    renderCell: (params) => {
      // const onClick = (e) => {
        // e.stopPropagation(); // don't select this row after clicking
        // const api = params.api;
        // const thisRow = {};
        // api
        //   .getAllColumns()
        //   .filter((c) => c.field !== "__check__" && !!c)
        //   .forEach(
        //     (c) => (thisRow[c.field] = params.getValue(params.id, c.field))
        //   );
       return (<Tooltip title="Edit">
                    <IconButton
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedRow(params.row);
                          setShowComponent({ add: false, edit: true, delete: false }) 
                          }} >
                      <EditIcon />

                    </IconButton>
              </Tooltip>
          )
    }
  },
{
  field: "delete",
  headerName: "Delete",
  sortable: false,
  renderCell: (params) => {
          return (<Tooltip title="Delete">
                    <IconButton
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedRow(params.row);
                          setShowComponent({ add: false, edit: false, delete: true }) 
                          }} >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
          )
    }
  }
,
  {
    field: "numProducts",
    headerName: "View products",
    sortable: false,
    width: 160,
    renderCell: (params) => {
    return (<Tooltip title="Show Products">
                <IconButton onClick={() => navigate(`/products/${params.row.id}`)}>
                  <Badge badgeContent={params.row.numOfProducts} color="primary">
                    <DataSetIcon />
                  </Badge>
              </IconButton>  
            </Tooltip>)
      }
  }
  
];
  // fetching data.
  React.useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);

  const { data, isLoading, error } = useSelector((state) => {  
        console.log('state category'); 
        console.dir(state.categoryReducer);
        return state.categoryReducer
    });

  const handleSelectRow = (row) => {
    setSelectedRow(row);
  };

  const handleAddCategory = () => {
    setShowComponent({ add: true, edit: false, delete: false });
    setSelectedRow({ id: -1, name: "", description: "" });
  };

  return (
    <Box sx={{ width: "100%" }}>
      {isLoading && <p>Loading category list...</p>}
      {error && <p>{error}</p>}
      <Paper sx={{ width: "100%", mb: 2 }}>
        <Toolbar sx={[ { pl: { sm: 2 }, pr: { xs: 1, sm: 1 } } ]} >
          <Typography
              sx={{ flex: "1 1 100%" }} variant="h6" id="tableTitle" component="div" > Category List
          </Typography>
          <Button color="inherit" size="small" variant="contained" onClick={() => handleAddCategory()}> 
            <AddIcon></AddIcon>
          </Button>
        </Toolbar>
             <Box sx={{ height: 400, width: '100%' }}>
       <DataGrid
        rows={data}
        columns={columns}
        initialState={{
            pagination: {
                paginationModel: {
                    pageSize: 5,
                }
            }
        }}
        pageSize={5}
        // checkboxSelection
        // disableRowSelectionOnClick
        />
    </Box>

      {showComponent.edit === true && (
        <EditCategory objectData={selectedRow} action={"edit"} onCompletion={onCloseAction}/>
      )}
      {showComponent.delete === true && (
        <EditCategory objectData={selectedRow} action={"delete"} onCompletion={onCloseAction} />
      )}
      {showComponent.add === true && (
        <EditCategory selectedData={selectedRow} action={"add"} onCompletion={onCloseAction} />
      )}
      </Paper>
    </Box>
  );
};

export default CategoryList;

