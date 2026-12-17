import * as React from "react";
import { alpha } from "@mui/material/styles";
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
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import FilterListIcon from "@mui/icons-material/FilterList";
import { visuallyHidden } from "@mui/utils";
import useFetchCollection from "../api/useFetchCollection";
import { Outlet, useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

const getComparator = (order, orderBy) => {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
};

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
];

function EnhancedTableHead(props) {
  const {
    onSelectCheck: onSelectCheck,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort,
  } = props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          {/* <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectCheck}
            slotProps={{
              input: { "aria-label": "select all" },
            }}
          /> */}
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? "right" : "left"}
            padding={headCell.disablePadding ? "none" : "normal"}
            sortDirection={orderBy === headCell.id ? order : false}>
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : "asc"}
              onClick={createSortHandler(headCell.id)}>
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === "desc" ? "sorted descending" : "sorted ascending"}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

function EnhancedTableToolbar(props) {
  const { numSelected } = props;
  return (
    <Toolbar
      sx={[
        {
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
        },
        numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(
              theme.palette.primary.main,
              theme.palette.action.activatedOpacity,
            ),
        },
      ]}
    >
      {numSelected > 0 ? (
        <Typography
          variant="subtitle1"
          component="div"
          sx={{
            color: "inherit",
            flex: "1 1 100%",
          }}
        >
          {numSelected} selected
        </Typography>
      ) : (
        <Typography
          sx={{ flex: "1 1 100%" }}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          Category List
        </Typography>
      )}
      {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Filter list">
          <IconButton>
            <FilterListIcon />
          </IconButton>
        </Tooltip>
      )}
    </Toolbar>
  );
}
const CategoryTable = () => {

   const navigate = useNavigate();
  // fetching data.
  const { data, isPending, error } = useFetchCollection("categories");

//    const visibleRows = React.useMemo(
//       () =>
//         [...data]
//           .sort(getComparator(order, orderBy))
//           .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
//       [order, orderBy, page, rowsPerPage],
//     );

  console.log("--------- rows fetched");
  console.dir(data);

  const [order, setOrder] = React.useState("asc");
  const [orderBy, setOrderBy] = React.useState("calories");
  const [checkedArray, setCheckedArray] = React.useState([]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const [selectedRow, setSelectedRow] = React.useState(0);

  const handleSelectRow = (rowIndex, categoryId) => {
    setSelectedRow(rowIndex);
    navigate(`edit/${categoryId}`);
  }

    const handleAddCategory = () => {
    navigate('create');
  }
  
  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  
  const onSelectCheck = (event, id) => {
    const newCheckedArray = [];

    console.log('onSelectCheck', event.target.checked, id);
    
    if (event.target.checked) {
        console.log('inside checked ')
        newCheckedArray.push(id);
        console.dir(newCheckedArray);
    } 

    // setCheckedArray([]);
    setCheckedArray(newCheckedArray);
    console.log('checkedArray');
    console.dir( checkedArray);
  }

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - data.length) : 0;

  return (
    <Box sx={{ width: "100%" }}>
      {isPending && <p>Loading user details...</p>}
      {error && <p>{error}</p>}
      <Paper sx={{ width: "100%", mb: 2 }}>
        <EnhancedTableToolbar numSelected={checkedArray.length} />
        <TableContainer>
          <Table
            sx={{ minWidth: 750 }}
            aria-labelledby="tableTitle"
            size="medium"
          >
            <EnhancedTableHead
              numSelected={checkedArray.length}
              order={order}
              orderBy={orderBy}
            //   onSelectAllClick={handleSelectAllClick}
              onRequestSort={handleRequestSort}
              rowCount={data ? data.length : 0}
            />
            <TableBody>
              {data &&
                data.map((row, index) => {
                  const isItemSelected = checkedArray.includes(row.id);
                  const labelId = `enhanced-table-checkbox-${index}`;

                  return (
                    <TableRow
                      selected={selectedRow === index + 1}
                      style={{ backgroundColor: (selectedRow === index + 1) ? "#d2d2dd" : "#FFF"}}
                      onClick={() => handleSelectRow( (index + 1), row.id)}
                      hover
                    //   onClick={(event) => handleClick(event, row.id)}
                      //role="checkbox"
                    //   aria-checked={isItemSelected}
                      tabIndex={-1}
                      key={row.id}
                    //  selected={isItemSelected}
                      sx={{ cursor: "pointer" }}
                    >
                      <TableCell padding="checkbox">
                        <Checkbox
                          color="primary"
                          onChange={(event) => onSelectCheck(event, row.id)}
                          
                          checked={checkedArray.includes(row.id)}
                          slotProps={{
                            input: { "aria-labelledby": labelId },
                          }}
                        />
                      </TableCell>
                      <TableCell
                        component="th"
                        id={labelId}
                        scope="row"
                        padding="none"
                      >
                        {row.id}
                      </TableCell>
                      <TableCell align="left">{row.name}</TableCell>
                      <TableCell align="left">{row.description}</TableCell>
                    </TableRow>
                  );
                })}
              {emptyRows > 0 && (
                <TableRow
                  style={{
                    height: 53 * emptyRows,
                  }}
                >
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={data ? data.length : 0}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
       <Button color="blue"  variant="contained"  onClick={() => handleAddCategory()} >
New Category 
       <AddIcon>
         </AddIcon>
  </Button>
       <Outlet />
    </Box>
  );
};

export default CategoryTable;

//   const handleSelectAllClick = (event) => {
//     //TODO: only select one item
//     // if (event.target.checked) {
//     //   const newSelected = rows.map((n) => n.id);
//     //   setSelected(newSelected);
//     //   return;
//     // }
//     // setSelected([]);
//   };

  //   const handleClick = (event, id) => {
//     // const selectedIndex = selected.indexOf(id);   
//     setSelected([]);
//     let newSelected = [] ;

//     newSelected = data.filter( item => (item.id === id));
 
//     // if (selectedIndex === -1) {
//     //   newSelected = newSelected.concat(selected, id);
//     // } else if (selectedIndex === 0) {
//     //   newSelected = newSelected.concat(selected.slice(1));
//     // } else if (selectedIndex === selected.length - 1) {
//     //   newSelected = newSelected.concat(selected.slice(0, -1));
//     // } else if (selectedIndex > 0) {
//     //   newSelected = newSelected.concat(
//     //     selected.slice(0, selectedIndex),
//     //     selected.slice(selectedIndex + 1),
//     //   );
//     // }
//     setSelected(newSelected);
//   };
