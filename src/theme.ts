'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
	palette:{
		primary:{
			main:'#359136'
		},
		text: {
			primary: 'rgb(26, 51, 83)', // your custom primary text color
		},
	},
	components: {
		MuiFormHelperText: {
			styleOverrides: {
				root: {
					margin: 0, // Removes margin
					padding: 0, // Removes padding
					lineHeight: '1rem', // Adjusts line spacing
				},
			},
		},
		MuiTextField: {
			defaultProps: {
				size: "small",
			},
			styleOverrides: {
				root: {
					borderRadius: '100px',
				}
			}
		},
		MuiSelect: {
			defaultProps: {
				size: "small", // Set default size to small
			},
		},

		MuiList: {
			styleOverrides: {
				root: {
					padding: "0px !important", // Remove padding from the list
				},
			},
		},
		MuiButton:{
			defaultProps: {
				disableElevation:true
			},
		},
		MuiMenuItem: {
			styleOverrides: {
				root: {
					'&.Mui-selected': {
						backgroundColor: 'rgba(0, 128, 0, 0.3)', // Darker green background
						'&:hover': {
							backgroundColor: 'rgba(0, 128, 0, 0.5)', // Even darker on hover
						},
					},
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					borderRadius:'10px',
					boxShadow:'none',
					backgroundColor: 'rgb(255, 255, 255)',
					border: '1px solid rgb(230, 235, 241)',
				}
			}
		},
		MuiPaper: {
			styleOverrides: {
				root: {
					borderRadius:'10px',
					boxShadow:'none',
					backgroundColor: 'rgb(255, 255, 255)',
					border: '1px solid rgb(230, 235, 241)',
				}
			}
		}
	}
});

export default theme;