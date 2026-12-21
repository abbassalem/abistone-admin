import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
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

const ProductList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedCategoryId } = useParams();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("name");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const error = useSelector((state) => state.categoryReducer.error);
  const isLoading = useSelector((state) => state.categoryReducer.isLoading);

  const selectedCategory = useSelector((state) => {
    console.log('state data');
    console.dir(state.categoryReducer.data);
    const result = state.categoryReducer.data.filter((cat) => (cat.id === selectedCategoryId));
    console.log(result);
    console.dir(result);
    return result[0];
    });

  useEffect(() => {
    dispatch(getAllProducts(selectedCategoryId));
  }, []);

  // const { data, isLoading, error } = useSelector((state) => {
  //       console.log('state category');
  //       console.dir(state.categoryReducer);
  //       return state.categoryReducer
  //   });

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

  //   const visibleRows = useMemo(
  //       () =>
  //         [...selectedCategory.products]
  //           .sort(getComparator(order, orderBy))
  //           .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
  //       [order, orderBy, page, rowsPerPage],
  //     );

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

  const handleSelectRow = (row) => {
    setSelectedRow(row);
    // navigate(`edit/${categoryId}`);
  };

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0
      ? Math.max(0, (1 + page) * rowsPerPage - selectedCategory.products.length)
      : 0;

  const headCells = [
    {
      id: "id",
      numeric: false,
      disablePadding: true,
      label: "ID",
    },
    {
      id: "name",
      numeric: false,
      disablePadding: false,
      label: "Category name",
    },
    {
      id: "description",
      numeric: false,
      disablePadding: false,
      label: "Description",
    },
    {
      id: "Edit",
      numeric: false,
      disablePadding: false,
      label: "Edit",
    },
    {
      id: "delete",
      numeric: false,
      disablePadding: false,
      label: "Delete",
    },
  ];

  const EnhancedTableHead = (props) => {
    const {
      // onSelectCheck: onSelectCheck,
      order,
      orderBy,
      rowCount,
      onRequestSort,
    } = props;
    const createSortHandler = (property) => (event) => {
      onRequestSort(event, property);
    };

    return (
      <TableHead>
        <TableRow>
          {headCells.map((headCell) => (
            <TableCell
              style={{
                color: "black",
                fontFamily: "Helvetica Neue",
                fontSize: "medium",
                fontFace: "arial",
                background: "fafa",
              }}
              key={headCell.id}
              align="left"
              padding="normal"
              sortDirection={orderBy === headCell.id ? order : false}
            >
              <TableSortLabel
                active={orderBy === headCell.id}
                direction={orderBy === headCell.id ? order : "asc"}
                onClick={createSortHandler(headCell.id)}
              >
                {headCell.label}
                {orderBy === headCell.id ? (
                  <Box component="span" sx={visuallyHidden}>
                    {order === "desc"
                      ? "sorted descending"
                      : "sorted ascending"}
                  </Box>
                ) : null}
              </TableSortLabel>
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
    );
  };

  const descendingComparator = (a, b, orderBy) => {
    if (b[orderBy] < a[orderBy]) {
      return -1;
    }
    if (b[orderBy] > a[orderBy]) {
      return 1;
    }
    return 0;
  };

  const getComparator = (order, orderBy) => {
    return order === "desc"
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);
  };

  const handleSelectedProduct = (id) => {
    // setSelectedItemId(id);
  };

  const handleAddProduct = () => {
    setShowComponent({ add: true, edit: false, delete: false });
    setSelectedRow({ id: -1, name: "", description: "" });
  };

  const backToCategory = () => {
     navigate('/categories');
  }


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
            } ]} >
        <IconButton
            color="inherit"
            size="small"
            variant="contained"
            onClick={() => backToCategory()}>
                <ArrowBack/>
            &nbsp;Back to categories
          </IconButton>
          <Typography
            sx={{ flex: "1 1 100%" }}
            variant="h6" id="tableTitle" component="div" >
             <center><i>Product List for category:</i>: <b>{selectedCategory.name}</b> &nbsp; [{selectedCategory.id}]</center>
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

        <TableContainer>
          <Table
            sx={{ minWidth: 750 }}
            aria-labelledby="tableTitle"
            size="medium"
          >
            <EnhancedTableHead
              order={order}
              orderBy={orderBy}
              onRequestSort={handleRequestSort}
              rowCount={
                selectedCategory.products ? selectedCategory.products.length : 0 } />
            <TableBody>
              {selectedCategory.products &&
                selectedCategory.products.map((row, index) => {
                  return (
                    <TableRow
                      selected={selectedRow === index + 1}
                      style={{
                        backgroundColor:
                          selectedRow.id === row.id ? "#d2d2dd" : "#FFF",
                      }}
                      onClick={() => handleSelectRow(row)}
                      hover
                      tabIndex={-1}
                      key={row.id}
                      sx={{ cursor: "pointer" }} >
                      <TableCell align="left">{row.id}</TableCell>
                      <TableCell align="left">{row.name}</TableCell>
                      <TableCell align="left">{row.description}</TableCell>
                      <TableCell align="left">
                        <Tooltip title="Edit">
                          <IconButton
                            onClick={() =>
                              setShowComponent({
                                add: false,
                                edit: true,
                                delete: false,
                              })
                            } >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                      <TableCell align="left">
                        <Tooltip title="Delete">
                          <IconButton
                            onClick={() =>
                              setShowComponent({
                                add: false,
                                edit: false,
                                delete: true,
                              })
                            }
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })}
              {emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={
            selectedCategory.products ? selectedCategory.products.length : 0
          }
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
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
