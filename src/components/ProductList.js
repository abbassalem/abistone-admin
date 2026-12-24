import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import ArrowBack from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import { visuallyHidden } from "@mui/utils";
import Button from "@mui/material/Button";
import EditProduct from "./EditProduct";
import getAllProducts from "../redux/thunks/getProductThunk";
import { DataGrid } from '@mui/x-data-grid';

const ProductList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedCategoryId } = useParams();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const error = useSelector((state) => state.categoryReducer.error);
  const isLoading = useSelector((state) => state.categoryReducer.isLoading);

  const selectedCategory = useSelector((state) => {
    const result = state.categoryReducer.data.filter(
      (cat) => cat.id === selectedCategoryId,
    );
    console.log(result);
    console.dir(result);
    return result[0];
  }); 

  useEffect(() => {
    dispatch(getAllProducts(selectedCategoryId));
  }, []);

  const [selectedRow, setSelectedRow] = useState({
    id: 0,
    name: "",
    description: "",
  });

  const [showComponent, setShowComponent] = useState({
    add: false,
    edit: false,
    delete: false,
  });

  const onCloseAction = (action) => {
    console.log("oncloseaction = ", action);
    console.dir(showComponent);
    dispatch(getAllProducts(selectedCategoryId));
    switch (action) {
      case "edit":
        setShowComponent({ ...showComponent, edit: false });
        break;
      case "add":
        setShowComponent({ ...showComponent, add: false });
        break;
      case "delete":
        setShowComponent({ ...showComponent, delete: false });
        break;
    }
  };

  const columns = [
    {
      field: "id",
      headerName: "ID",
      type: "string",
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
      disableColumnMenu: true,
      filreable: false,
      sortable: false,
      renderCell: (params) => {
        return (
          <Tooltip title="Edit">
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                setSelectedRow(params.row);
                setShowComponent({ add: false, edit: true, delete: false });
              }}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
        );
      },
    },
    {
      field: "delete",
      headerName: "Delete",
      disableColumnMenu: true,
      filreable: false,
      sortable: false,
      renderCell: (params) => {
        return (
          <Tooltip title="Delete">
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                setSelectedRow(params.row);
                setShowComponent({ add: false, edit: false, delete: true });
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        );
      },
    },
  ];

  const handleAddProduct = () => {
    setShowComponent({ add: true, edit: false, delete: false });
    setSelectedRow({ id: -1, name: "", description: "" });
  };

  const backToCategory = () => {
    navigate("/categories");
  };

  return (
    <Box sx={{ width: "100%" }}>
      {isLoading && <p>Loading user details...</p>}
      {error && <p>{error}</p>}
      <Paper sx={{ width: "100%", mb: 2 }}>
        <Toolbar
          sx={[
            {
              pl: { sm: 1 },
              pr: { xs: 1, sm: 1 },
            },
          ]}
        >
          <IconButton
            color="inherit"
            size="small"
            variant="contained"
            onClick={() => backToCategory()}
          >
            <ArrowBack />
            &nbsp;Back to categories
          </IconButton>
          <Typography
            sx={{ flex: "1 1 100%" }}
            variant="h6"
            id="tableTitle"
            component="div"
          >
            <center>
              <i>Product List for category:</i>: <b>{selectedCategory.name}</b>{" "}
              &nbsp; [{selectedCategory.id}]
            </center>
          </Typography>
          <Button
            color="inherit"
            size="small"
            variant="contained"
            onClick={() => handleAddProduct()}
          >
            <AddIcon></AddIcon>
          </Button>
        </Toolbar>
        <DataGrid
          rows={selectedCategory.products}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5,
              },
            },
          }}
          pageSize={5}
          // checkboxSelection
          // disableRowSelectionOnClick
        />
      </Paper>
      {showComponent.edit === true && (
        <EditProduct
          selectedCategoryId={selectedCategoryId}
          objectData={selectedRow}
          action={"edit"}
          onCompletion={onCloseAction}
        />
      )}
      {showComponent.delete === true && (
        <EditProduct
          selectedCategoryId={selectedCategoryId}
          objectData={selectedRow}
          action={"delete"}
          onCompletion={onCloseAction}
        />
      )}
      {showComponent.add === true && (
        <EditProduct
          selectedCategoryId={selectedCategoryId}
          selectedData={selectedRow}
          action={"add"}
          onCompletion={onCloseAction}
        />
      )}
    </Box>
  );
};

export default ProductList;
